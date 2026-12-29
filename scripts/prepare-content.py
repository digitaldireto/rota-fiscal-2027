import re,json,pdfplumber
from pathlib import Path
raw=Path('/tmp/edital-2026.txt').read_text().replace('É','é')
# Exact subject headings from the current syllabus.
names=['Língua Portuguesa','Língua Inglesa','Raciocínio Lógico-Matemático e Estatística','Direito Constitucional','Direito Administrativo','Economia e Finanças Públicas','Administração Geral e Pública','Administração Geral e Pública e Finanças Públicas','Fluência em Dados','Contabilidade Geral e Avançada','Contabilidade Geral','Auditoria','Direito Tributário','Direito Previdenciário','Direito Tributário e Previdenciário','Legislação Tributária','Comércio Internacional','Legislação Aduaneira']
slug=lambda s: {'Língua Portuguesa':'portugues','Língua Inglesa':'ingles','Raciocínio Lógico-Matemático e Estatística':'logica','Direito Constitucional':'constitucional','Direito Administrativo':'administrativo','Economia e Finanças Públicas':'economia','Administração Geral e Pública':'administracao','Administração Geral e Pública e Finanças Públicas':'administracao-financas','Fluência em Dados':'dados','Contabilidade Geral e Avançada':'contabilidade-avancada','Contabilidade Geral':'contabilidade','Auditoria':'auditoria','Direito Tributário':'tributario','Direito Previdenciário':'previdenciario','Direito Tributário e Previdenciário':'tributario-previdenciario','Legislação Tributária':'legislacao-tributaria','Comércio Internacional':'comercio','Legislação Aduaneira':'aduaneira'}[s]
source='https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/comunicado-receita-federal-publica-edital-de-concurso-para-a-carreira-tributaria-e-aduaneira/edital.pdf/@@download/file'
start=raw.index('ANEXO I - CONTEÚDO PROGRAMÁTICO'); text=raw[start:]; split=text.index('CONTEÚDO PROGRAMÁTICO - ANALISTA-TRIBUTÁRIO')
subjects=[]
for role,section in [('auditor',text[:split]),('analista',text[split:])]:
 matches=list(re.finditer(r'^('+ '|'.join(re.escape(n) for n in sorted(names,key=len,reverse=True))+r')[.:]\s*',section,re.M))
 for i,m in enumerate(matches):
  content=section[m.end():matches[i+1].start() if i+1<len(matches) else len(section)]
  content=re.split(r'ANEXO II|ANEXO III',content)[0]
  content=re.sub(r'Documento assinado digitalmente.*?Seção 3','',content,flags=re.S)
  content=re.sub(r'MÓDULO II - CONHECIMENTOS ESPECÍFICOS','',content)
  content=' '.join(content.split())
  topics=[]
  chunks=re.split(r'(?:^|\s)(\d+)\.\s+(?!\d)',content)
  for j in range(1,len(chunks)-1,2):
   full=chunks[j+1].strip(); title=re.split(r'\s\d+\.\d',full)[0].strip().rstrip('.')
   if title:topics.append({'title':title if len(title)<250 else title.split('. ')[0], 'content':full})
  subjects.append({'id':slug(m.group(1)), 'name':m.group(1),'role':role,'topics':topics,'syllabus':content})
Path('src/data/curriculum.json').write_text(json.dumps(subjects,ensure_ascii=False,indent=2))
# Historical questions: preserve original statements, definitive answer keys; omit annulled and visual-only items.
questions=[]
for index,role,period in [(0,'auditor','Manhã'),(1,'auditor','Tarde'),(2,'analista','Manhã'),(3,'analista','Tarde')]:
 key=Path(f'/tmp/rfb/{role}.txt').read_text(); block=re.search(r'TIPO\s+1 \('+period+r'\)(.*?)(?:TIPO\s+2|$)',key,re.S).group(1)
 answers=re.findall(r'(?<!\w)[ABCDE*](?!\w)',block)
 alltext=''
 with pdfplumber.open(f'/tmp/rfb/prova{index}.pdf') as pdf:
  for page in pdf.pages[2:]:
   for box in [(0,48,page.width/2,page.height-58),(page.width/2,48,page.width,page.height-58)]:
    alltext+='\n'+(page.crop(box).extract_text() or '')
 starts=list(re.finditer(r'^\s*(\d{1,3})\s*$',alltext,re.M))
 support=[]
 for sm in re.finditer(r'^Text (I|II)\s*$',alltext,re.M):
  rest=alltext[sm.end():]; end=re.search(r'^\s*\d{1,3}\s*$',rest,re.M)
  support.append(rest[:end.start()].strip() if end else '')
 current='portugues' if period=='Manhã' else ('administrativo' if role=='auditor' else 'constitucional')
 for i,m in enumerate(starts):
  num=int(m.group(1)); segment=alltext[m.end():starts[i+1].start() if i+1<len(starts) else len(alltext)].strip()
  prev=alltext[starts[i-1].end() if i else 0:m.start()]
  for n in names:
   if re.search(r'^'+re.escape(n)+r'\s*$',prev,re.M):current=slug(n)
  # Older syllabus subjects mapped to their current names.
  if re.search(r'^Fluência de Dados\s*$',prev,re.M):current='dados'
  if re.search(r'^Contabilidade Geral e Pública\s*$',prev,re.M):current='contabilidade-avancada'
  if 'Raciocínio Lógico' in prev and period=='Manhã':current='logica'
  if 'Estatística' in prev and period=='Manhã':current='logica'
  if 'Administração Geral' in prev and period=='Manhã':current='administracao' if role=='auditor' else 'administracao-financas'
  if 'Administração Pública' in prev and period=='Manhã':current='administracao' if role=='auditor' else 'administracao-financas'
  if 'Economia' in prev and period=='Manhã':current='economia' if role=='auditor' else 'administracao-financas'
  if 'Matemática Financeira' in prev:current='logica'
  if role=='analista' and current in ['tributario','previdenciario']:current='tributario-previdenciario'
  if not 0<num<=len(answers) or answers[num-1]=='*':continue
  parts=re.split(r'\([ABCDE]\)\s*',segment)
  if len(parts)!=6:continue
  if re.search(r'figura|imagem a seguir|gráfico a seguir|tabela a seguir|ilustra|código Python|código R|código que',parts[0],re.I) or re.search(r'[\ue000-\uf8ff]',segment):continue
  options=parts[1:];options[-1]=re.split(r'\nText (?:I|II)\s*\n',options[-1])[0];options[-1]=re.split(r'\n(?:Língua|Direito|Legislação|Fluência|Contabilidade|Administração|Comércio|Auditoria|Módulo|Raciocínio|Economia|Estatística)',options[-1])[0]
  questions.append({'id':f'fgv-{role}-{period}-{num}','role':role,'subject':current,'topic':'Questões oficiais FGV 2023','statement':((support[0 if (num<=15 if role=='auditor' else num<=19) else 1]+'\n\n') if current=='ingles' and len(support)>=2 else '')+parts[0].strip(),'options':[x.strip() for x in options],'answer':'ABCDE'.index(answers[num-1]),'explanation':f'Gabarito definitivo FGV: alternativa {answers[num-1]}. Questão {num}, prova de {period.lower()}, tipo 1, aplicada em 19/03/2023. Para a revisão conceitual, consulte os assuntos da disciplina em Materiais. A legislação desta questão é a vigente na prova de 2023; não substitui o edital atual.','origin':'FGV · Receita Federal 2023'})
Path('src/data/official-questions.json').write_text(json.dumps(questions,ensure_ascii=False,indent=2))
print('Subjects',[(s['role'],s['id'],len(s['topics'])) for s in subjects]);print('Official questions',len(questions));from collections import Counter;print(Counter((q['role'],q['subject']) for q in questions))
