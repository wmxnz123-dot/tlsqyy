document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.header-actions').forEach((actions,index)=>{
    actions.querySelectorAll('.login-btn,.workbench-btn').forEach(item=>item.remove());
    const menu=document.createElement('div');
    menu.className='account-menu';
    menu.innerHTML=`<button class="account-trigger" type="button" aria-expanded="false" aria-controls="accountPanel${index}"><span class="account-avatar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"></circle><path d="M4.5 20c0-3.9 3.4-6.2 7.5-6.2s7.5 2.3 7.5 6.2"></path></svg></span><span class="account-name">数据开发方</span><span class="account-caret">▾</span></button><section class="account-panel" id="accountPanel${index}" aria-label="用户账户菜单" hidden><div class="account-head"><strong>数据开发方</strong><p>我的角色：平台监管方、平台运营方</p></div><div class="account-org"><span>所在单位：</span><strong>**信息技术有限公司</strong><em>已认证</em></div><div class="account-entry-grid"><button type="button" data-account-action="企业服务中心"><span>企业服务中心</span><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 11h9l3 3h12v12H4z" fill="#7fb3ef"></path><path d="M4 11h9l3 3H4z" fill="#a9cdf5"></path><path d="M13 17h7M16.5 13.5v7" stroke="#fff" stroke-width="1.6" stroke-linecap="round"></path></svg></button><a href="sjsx/admin_workbench.html"><span>运营管理中心</span><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4l10 4v8c0 6-4.4 10.3-10 12-5.6-1.7-10-6-10-12V8z" fill="#8ab8f2"></path><path d="M12 16l3 3 5-6" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg></a></div><div class="account-logout"><button type="button" data-account-action="退出登录"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v7"></path><path d="M7.2 7.2a7 7 0 1 0 9.6 0"></path></svg>退出登录</button></div></section>`;
    const mobileButton=actions.querySelector('.menu-btn');
    actions.insertBefore(menu,mobileButton||null);
    const trigger=menu.querySelector('.account-trigger'),panel=menu.querySelector('.account-panel');
    const open=()=>{document.querySelectorAll('.account-panel').forEach(item=>item.hidden=true);document.querySelectorAll('.account-trigger').forEach(item=>item.setAttribute('aria-expanded','false'));panel.hidden=false;trigger.setAttribute('aria-expanded','true');};
    const close=()=>{panel.hidden=true;trigger.setAttribute('aria-expanded','false');};
    trigger.addEventListener('click',event=>{event.stopPropagation();const opening=panel.hidden;document.querySelectorAll('.account-panel').forEach(item=>item.hidden=true);document.querySelectorAll('.account-trigger').forEach(item=>item.setAttribute('aria-expanded','false'));panel.hidden=!opening;trigger.setAttribute('aria-expanded',String(opening));});
    let closeTimer=null;
    const keepOpen=()=>{if(closeTimer){clearTimeout(closeTimer);closeTimer=null;}};
    const scheduleClose=()=>{if(closeTimer)clearTimeout(closeTimer);closeTimer=setTimeout(close,180);};
    trigger.addEventListener('mouseenter',open);
    trigger.addEventListener('mouseleave',scheduleClose);
    panel.addEventListener('mouseenter',keepOpen);
    panel.addEventListener('mouseleave',scheduleClose);
    panel.addEventListener('click',event=>event.stopPropagation());
    menu.querySelectorAll('[data-account-action]').forEach(button=>button.addEventListener('click',()=>{const old=document.querySelector('.account-menu-toast');if(old)old.remove();const toast=document.createElement('div');toast.className='account-menu-toast';toast.textContent=`${button.dataset.accountAction}入口待接入`;document.body.appendChild(toast);setTimeout(()=>toast.remove(),1800);}));
    document.addEventListener('click',close);
    document.addEventListener('keydown',event=>{if(event.key==='Escape')close();});
  });
});
