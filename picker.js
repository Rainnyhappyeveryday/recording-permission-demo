const baseDraw=draw;
draw=function(state){
 if(state==='picker'){
  baseDraw('none');
  layer.insertAdjacentHTML('beforeend',`<div class="mask"></div><div class="picker"><h2>添加指定用户</h2><div class="picker-body"><div class="picker-tabs"><span class="active">课堂成员</span><span>通讯录</span></div><div class="picker-search">⌕　搜索姓名或工号</div><div class="picker-person"><input type="checkbox" checked> 李明　·　教师</div><div class="picker-person"><input type="checkbox" checked> 陈晨　·　参与人</div><div class="picker-person"><input type="checkbox"> 王静　·　助教</div><div class="help" style="margin-top:11px">仅可选择系统内部 UID 用户；获批用户作为额外授权保留。</div></div><div class="picker-foot"><button class="btn" onclick="draw('share')">取消</button><button class="btn primary" onclick="selectedUserCount=2;draw('share')">确定（2 人）</button></div></div>`);
  return;
 }
 baseDraw(state);
 if(state==='settings')layer.querySelectorAll('.choice')[3].onclick=()=>{mode='指定用户可见';draw('picker')};
};
if(new URLSearchParams(location.search).get('state')==='picker'){mode='指定用户可见';draw('picker')}
