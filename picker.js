const baseDraw=draw;
draw=function(state){
 if(state==='picker'){
  baseDraw('none');
  const people=[['李明','教师'],['陈晨','参与人'],['王静','助教'],['周雅','参与人']];
  layer.innerHTML=`<div class="mask"></div><div class="picker"><h2>添加指定用户</h2><div class="picker-body"><div class="picker-tabs"><span class="active">课堂成员</span><span>通讯录</span></div><input class="picker-search" placeholder="搜索姓名或工号" aria-label="搜索用户"><div class="picker-people">${people.map(([name,role])=>`<label class="picker-person"><input type="checkbox" value="${name}" ${assignedUsers.includes(name)?'checked':''}> <span>${name}　·　${role}</span></label>`).join('')}</div><div class="help" style="margin-top:11px">所选内部用户可直接查看该录制。</div></div><div class="picker-foot"><button class="btn" id="picker-cancel">取消</button><button class="btn primary" id="picker-save">确定</button></div></div>`;
  layer.querySelector('#picker-cancel').onclick=()=>draw(pickerReturn);
  layer.querySelector('#picker-save').onclick=()=>{assignedUsers=[...layer.querySelectorAll('.picker-person input:checked')].map(x=>x.value);draw(pickerReturn)};
  return;
 }
 baseDraw(state);
 if(state==='settings')layer.querySelectorAll('.choice')[3].onclick=()=>{mode='指定用户可见';pickerReturn='share';draw('picker')};
};
if(new URLSearchParams(location.search).get('state')==='picker'){mode='指定用户可见';draw('picker')}
