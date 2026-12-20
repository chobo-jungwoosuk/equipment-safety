const W='https://www.osha.gov/welding-cutting-brazing/hazards-solutions', H='https://www.osha.gov/etools/machine-guarding/presses/hydraulic', F='https://www.hse.gov.uk/agriculture/topics/machinery/fluid.htm';
const C=(title,visual,action,risk,prevention,source=W)=>({title,visual,action,risk,prevention,source});
const shock=C('감전 주의','shock','젖은 손이나 장갑으로 통전부를 만지는 행동','감전 및 전기적 화상','건조한 손과 보호구를 유지하고 작업 전 절연·접지 상태를 확인합니다.');
const heat=C('화상 주의','heat','작업 직후 뜨거운 모재나 장비에 접촉하는 행동','접촉 화상','고온부를 직접 만지지 않고 적합한 도구와 보호구를 사용합니다.');
const fire=C('화재 주의','fire','가연성 물질 주변에서 불티가 발생하는 작업','화재·화상','작업 전 가연성 물질을 제거하고 소화기 위치를 확인하며 작업 후 잔불을 점검합니다.');
const ppe=C('보호구 착용','ppe','용접면·용접장갑·작업복 등 보호구 없이 작업하는 행동','안구 손상과 피부 화상','작업에 맞는 용접면, 용접장갑, 난연성 작업복 및 안전화를 착용합니다.');
const tongs=C('고온 모재 취급','tongs','용접 직후 모재를 손으로 집는 행동','손과 손가락의 화상','전용 집게를 사용하고 냉각 여부를 확인합니다. 맨손으로 직접 집지 않습니다.');
const vent=C('국소배기장치 사용','vent','환기나 국소배기 없이 용접하는 행동','용접 흄 및 유해가스 노출','작업 전 국소배기장치를 가동하고 충분한 환기를 확보합니다.');
const arc=C('아크광 직접 관찰 금지','arc','용접 아크광을 맨눈으로 직접 바라보는 행동','각막 손상 및 피부 손상','적절한 차광도의 용접면과 부스 차광막을 사용합니다.');
const professor=C('교수 외 조작 금지','stop:손','학생이 장비의 버튼이나 페달을 조작하는 행동','예기치 않은 작동에 의한 압착·절단','학과 방침에 따라 교수 외에는 조작 및 작동을 금지합니다.',H);
const pinch=C('끼임·압착 주의','warn:↧','가압부 또는 이동부에 손이나 신체를 넣는 행동','압착·골절·절단','위험구역에 신체를 넣지 않고 교수의 지시에 따라 안전거리를 유지합니다.',H);
const oil=C('고압유 누출 주의','warn:!','가압 상태에서 누유 부위를 손으로 확인하는 행동','고압유의 피부 침투 및 조직 손상','접촉하지 말고 즉시 교수에게 보고합니다. 가압 상태에서 수리하지 않습니다.',F);
const guard=C('방호장치 해제 금지','stop:!','방호장치를 임의로 해제하거나 우회하는 행동','위험부 노출 및 예기치 않은 작동','방호장치를 정상 상태로 유지하고 이상이 있으면 작동하지 않습니다.',H);
const fly=C('비산·낙하 주의','warn:✦','시험편이나 소재의 이탈·낙하 위험구역에 접근하는 행동','충격 및 안면 손상','소재를 안정적으로 지지하고 위험구역에서 떨어져 적합한 보호구를 착용합니다.',H);
const cutPpe=C('절단용 보호구 착용','blue:✓','절단 작업에 적절한 보호구 없이 접근하는 행동','불티와 복사열에 의한 안구·피부 손상','차광 보안경, 내열장갑, 난연성 작업복 및 안전화를 착용합니다.');
const tip=C('LPG 전용 화구 사용','stop:혼','다른 연료가스용 화구를 혼용하는 행동','불안정한 연소 및 역화 위험','학과 수칙에 따라 LPG 전용 화구만 사용하며 제조사 지정 조건을 준수합니다.');
const gas=C('가스 누설·역화 주의','warn:!','가스 연결부 또는 역화방지기에 이상이 있는데 작업하는 행동','화재 및 화상','사용 전 연결부·화구·호스·역화방지기를 점검하고 이상 시 작업을 중지하고 보고합니다.');
const motion=C('이동부 접근 금지','stop:손','작동 중 이동장치 또는 절단 헤드의 이동 범위에 접근하는 행동','충돌 및 끼임','장비 이동 범위를 확보하고 작동 중 손으로 밀거나 접근하지 않습니다.',H);
const cutTongs=C('고온 절단물 취급','tongs','절단 직후 모재나 절단물을 손으로 집는 행동','접촉 화상','전용 집게를 사용하고 냉각 여부를 확인합니다. 손으로 직접 집지 않습니다.');
const setting=C('운전 조건 임의 변경 금지','stop:!','지정 온도·운전 조건을 임의로 변경하는 행동','과열 및 화재 위험','담당 교수의 지시와 제조사 지정 건조·보관 조건 및 장비 허용범위를 준수합니다.',null);
const oven=C('고온부 접촉 금지','heat','고온 용접봉, 선반 또는 건조로 내부를 맨손으로 만지는 행동','접촉 화상','내열장갑과 적합한 내열 용기 또는 도구를 사용합니다.',null);
const noLoad=C('용접봉 외 물품 투입 금지','stop:×','가연성 물질, 액체, 음식물 등을 건조로에 넣는 행동','화재 및 오염','승인된 용접봉만 건조하고 통풍구를 막지 않습니다.',null);
const names=['실습실 공통','용접기','유압전단기','유압굴곡시험기','이동식 산소절단기','자동 산소절단기','용접봉 건조로'];
const configs=[[shock,heat,fire,ppe,tongs,vent,arc],[shock,heat,fire,ppe,tongs,vent,arc],[professor,pinch,oil,guard,fly],[professor,pinch,oil,guard,fly],[gas,heat,fire,cutPpe,tip,cutTongs,motion],[gas,heat,fire,cutPpe,tip,cutTongs,motion],[heat,fire,setting,oven,noLoad]];
const $=id=>document.getElementById(id);
const select=$('equipment'), risks=$('risks'), detail=$('detail'), pdf=$('pdfDialog');
names.forEach((name,i)=>select.add(new Option(name,i)));select.value='1';
function media(card,large=false){
 if(!card.visual.includes(':')){const img=document.createElement('img');img.src='assets/'+card.visual+'.webp';img.alt='';if(large)img.className='detail-media';return img}
 const [type,mark]=card.visual.split(':');const el=document.createElement('span');el.className='symbol '+type+(large?' detail-symbol':'');el.textContent=mark;el.setAttribute('aria-hidden','true');return el;
}
function show(card){$('detailTitle').textContent=card.title;const body=$('detailBody');body.replaceChildren(media(card,true));[['위험한 행동',card.action],['발생 가능한 사고',card.risk],['안전 행동',card.prevention]].forEach(([label,value])=>{const item=document.createElement('div');item.className='detail-item';const b=document.createElement('b');b.textContent=label;item.append(b,document.createTextNode(value));body.append(item)});const note=document.createElement('p');note.className='source';note.textContent='근거: 학과 안전수칙';if(card.source){note.append(' · ');const a=document.createElement('a');a.href=card.source;a.target='_blank';a.rel='noopener';a.textContent='참고 안전자료';note.append(a)}body.append(note);detail.showModal();}
function update(){const i=Number(select.value);const title=(i===0?'용접실습실':names[i])+' 안전수칙';$('rulesTitle').textContent=$('zoomTitle').textContent=title;$('paperImg').src=$('zoomImg').src='assets/rules-'+i+'.webp';$('paperImg').alt=title;$('zoomImg').alt=title+' 확대';$('pdfLink').href=$('zoomLink').href='assets/rules-'+i+'.pdf';risks.replaceChildren();configs[i].forEach((c,j)=>{const b=document.createElement('button');b.className='tile'+(j<3?' small':'');const title=document.createElement('strong');title.textContent=c.title;b.append(media(c),title);b.addEventListener('click',()=>show(c));risks.append(b)})}
select.addEventListener('change',update);$('paper').addEventListener('click',()=>pdf.showModal());$('zoomImg').addEventListener('click',()=>pdf.close());for(const d of [pdf,detail]){d.querySelector('.close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})}update();
