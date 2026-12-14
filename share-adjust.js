const priorDraw=draw;
let assignedUsers=[];
let pickerReturn='share';
policy='同单位可查看';
mode='仅自己和课堂创建人';
draw=function(state){
 if(state==='assigned'){
  priorDraw('none');
  layer.innerHTML=`<div class="mask"></div><div class="pop assigned-pop"><div class="pop-head"><h2><button class="assigned-back" id="assigned-back">‹</button> 已指定用户（${assignedUsers.length}）</h2><span class="x" id="assigned-close">×</span></div><div class="assigned-body"><div class="assigned-person"><span class="person-avatar creator">冯</span><span>冯雨晴 <small class="creator-tag">创建者</small></span></div>${assignedUsers.map(name=>`<div class="assigned-person"><span class="person-avatar">${name[0]}</span><span>${name}</span><button class="remove-person" data-name="${name}">移除</button></div>`).join('')}</div><div class="assigned-foot"><button id="assigned-add">＋ 添加指定用户</button></div></div>`;
  layer.querySelector('#assigned-back').onclick=()=>draw('share');
  layer.querySelector('#assigned-close').onclick=()=>draw('share');
  layer.querySelector('#assigned-add').onclick=()=>{pickerReturn='assigned';draw('picker')};
  layer.querySelectorAll('.remove-person').forEach(button=>button.onclick=()=>{assignedUsers=assignedUsers.filter(name=>name!==button.dataset.name);draw('assigned')});
  return;
 }
 priorDraw(state);
 if(state!=='share'&&state!=='ready')return;
 const body=layer.querySelector('.pop-body');
 const foot=layer.querySelector('.pop-foot');
 if(!body||!foot)return;
 const modes=['仅自己和课堂创建人','共建教师和助教可见','课堂参与人可见','指定用户可见'];
 const policies=['同单位可查看','所有人可查看','同单位可申请权限查看','所有人可申请权限查看'];
 const chosen=mode==='指定用户可见'?(assignedUsers.length?`<button class="avatar-trigger" id="view-users">${assignedUsers.slice(0,3).map(name=>`<i class="person-avatar">${name[0]}</i>`).join('')}<span>共${assignedUsers.length}人 ›</span></button>`:'<button class="circle-add" id="add-user" aria-label="添加指定用户">＋</button>'):'';
 body.innerHTML=`<section class="perm-section"><div class="perm-title">指定用户查看</div><div class="perm-control"><select class="share-select" id="scope-select" aria-label="指定用户查看范围">${modes.map(v=>`<option ${v===mode?'selected':''}>${v}</option>`).join('')}</select>${chosen}</div></section><section class="perm-section link-section"><div class="perm-row"><div class="perm-title">通过链接查看</div><button class="toggle ${linkOn?'on':''}" id="link-toggle" role="switch" aria-checked="${linkOn}" aria-label="通过链接查看"></button></div>${linkOn?`<div class="policy-control"><span class="policy-label">其他用户访问权限</span><select class="share-select policy-select" id="policy-select" aria-label="其他用户访问权限">${policies.map(v=>`<option ${v===policy?'selected':''}>${v}</option>`).join('')}</select></div>`:''}</section>`;
 foot.innerHTML='<button class="copy-link" id="copy-link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 14.5l5-5M7.4 16.6l-1.5 1.5a3.5 3.5 0 0 1-5-5l5-5a3.5 3.5 0 0 1 5 0M16.6 7.4l1.5-1.5a3.5 3.5 0 0 1 5 5l-5 5a3.5 3.5 0 0 1-5 0"/></svg>复制链接</button><button class="forward-icon" id="forward-icon" aria-label="转发" title="转发"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5v4C5 9 2 14 2 20c2.5-4 5.5-6 9-6v4l10-7-10-6Z"/></svg></button>';
 body.querySelector('#scope-select').onchange=e=>{mode=e.target.value;draw(state)};
 body.querySelector('#link-toggle').onclick=()=>{linkOn=!linkOn;draw(state)};
 body.querySelector('#policy-select')?.addEventListener('change',e=>{policy=e.target.value;draw(state)});
 body.querySelector('#add-user')?.addEventListener('click',()=>{pickerReturn='share';draw('picker')});
 body.querySelector('#view-users')?.addEventListener('click',()=>draw('assigned'));
 foot.querySelector('#copy-link').onclick=()=>showToast('链接已复制');
 foot.querySelector('#forward-icon').onclick=()=>draw('plugin');
};
const initialState=new URLSearchParams(location.search).get('state');
if(initialState==='selected')mode='指定用户可见';
if(initialState==='assigned'){mode='指定用户可见';assignedUsers=['李明','陈晨']}
if(initialState==='selected-users'){mode='指定用户可见';assignedUsers=['李明','陈晨']}
draw(['selected','selected-users'].includes(initialState)?'share':initialState||current);
