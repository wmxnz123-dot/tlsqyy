/* 在线开发：新增弹窗（可复用于任意页面）
   用法：页面引入本脚本（<script src="./online_dev_modal.js"></script>）并调用 openOnlineDevModal()
   openOnlineDevModal(true) 表示从任务详情进入：任务锁定，不可切换 */
(function () {
    if (document.getElementById('onlineDevModalOverlay')) return;

    var TASKS = [
        { code: 'CJ20261112001', name: '客户域数据服务化', count: 6 },
        { code: 'CJ20261115002', name: '营销域流量服务化', count: 3 }
    ];

    var style = document.createElement('style');
    style.textContent = [
        '.odm-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}',
        '@media (max-width:1100px){.odm-grid{grid-template-columns:1fr}}',
        '.odm-card{border:1px solid #e6e8eb;border-radius:10px;background:#fff;padding:18px;display:flex;flex-direction:column;gap:10px}',
        '.odm-card:hover{border-color:#bcd6ff;box-shadow:0 4px 14px rgba(22,119,255,.08)}',
        '.odm-top{display:flex;align-items:center;gap:10px}',
        '.odm-icon{width:36px;height:36px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;color:#fff;flex:none}',
        '.odm-icon.guide{background:linear-gradient(135deg,#1677ff,#4f46e5)}',
        '.odm-icon.sql{background:linear-gradient(135deg,#0f8a52,#0ea5e9)}',
        '.odm-title{font-weight:600;font-size:15px;color:#1f2329}',
        '.odm-sub{font-size:11.5px;color:#98a2b3}',
        '.odm-desc{font-size:12.5px;color:#646a73;line-height:1.6}',
        '.odm-list{font-size:12px;color:#646a73;line-height:1.9;margin:0;padding-left:18px;list-style:disc}',
        '.odm-foot{margin-top:auto;display:flex;justify-content:flex-end}',
        '.odm-btn{display:inline-flex;align-items:center;justify-content:center;height:32px;padding:0 14px;border-radius:6px;background:#1677ff;color:#fff;font-size:13px;text-decoration:none;cursor:pointer;transition:background .15s}',
        '.odm-btn:hover{background:#4096ff}',
        '.odm-sub-line{font-size:12.5px;color:#646a73;margin-bottom:14px}',
        '.odm-notice{margin-top:12px;padding:10px 12px;border-radius:8px;background:#eef5ff;color:#1d4ed8;font-size:12.5px;line-height:1.6}',
        /* 步骤条 */
        '.odm-steps{display:flex;align-items:center;gap:10px;margin-bottom:18px;font-size:12.5px;color:#98a2b3}',
        '.odm-step{display:flex;align-items:center;gap:6px}',
        '.odm-step .num{width:20px;height:20px;border-radius:50%;background:#eef1f5;color:#98a2b3;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:600}',
        '.odm-step.active{color:#1677ff;font-weight:500}',
        '.odm-step.active .num{background:#1677ff;color:#fff}',
        '.odm-step.done{color:#0f8a52}',
        '.odm-step.done .num{background:#e9f7ef;color:#0f8a52}',
        '.odm-step-line{width:48px;height:1px;background:#e6e8eb}',
        /* 任务选择 */
        '.odm-task-row{display:flex;align-items:center;gap:12px;margin-bottom:16px;padding:14px 16px;border:1px solid #e6e8eb;border-radius:10px;background:#fafbfc}',
        '.odm-task-row label{font-size:13px;color:#646a73;white-space:nowrap}',
        '.odm-task-row .req{color:#cf1322;margin-left:2px}',
        '.odm-task-row select{height:34px;border:1px solid #d0d5dd;border-radius:6px;padding:0 10px;font-size:13px;background:#fff;min-width:280px;color:#1f2329;outline:none}',
        '.odm-task-row select:focus{border-color:#1677ff}',
        '.odm-task-row select:disabled{background:#f0f2f5;color:#909399;cursor:not-allowed}',
        '.odm-task-tip{font-size:12px;color:#98a2b3}',
        /* 未选择任务时锁定开发方式 */
        '.odm-mode-area.locked .odm-grid{opacity:.5;pointer-events:none}',
        '.odm-mode-area.locked .odm-notice{opacity:.6}'
    ].join('\n');
    document.head.appendChild(style);

    var overlay = document.createElement('div');
    overlay.id = 'onlineDevModalOverlay';
    overlay.className = 'fixed inset-0 bg-black bg-opacity-30 z-[80] hidden flex items-center justify-center';
    overlay.innerHTML = [
        '<div class="bg-white rounded-lg shadow-2xl w-[880px] max-w-[calc(100vw-32px)] max-h-[86vh] flex flex-col overflow-hidden">',
        '  <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">',
        '    <span class="text-[16px] font-bold text-[#303133]">新增在线开发</span>',
        '    <i class="fa-solid fa-xmark text-gray-400 cursor-pointer hover:text-[#1c7ffd] text-lg" onclick="closeOnlineDevModal()"></i>',
        '  </div>',
        '  <div class="p-6 overflow-y-auto">',
        '    <div class="odm-steps">',
        '      <div id="onlineDevStep1" class="odm-step active"><span class="num">1</span>选择开发任务</div>',
        '      <span class="odm-step-line"></span>',
        '      <div id="onlineDevStep2" class="odm-step"><span class="num">2</span>选择开发方式</div>',
        '    </div>',
        '    <div class="odm-task-row">',
        '      <label>开发任务<span class="req">*</span></label>',
        '      <div class="relative">',
        '        <select id="onlineDevTaskSelect">',
        '          <option value="">请选择开发任务</option>',
        TASKS.map(function (t) { return '<option value="' + t.code + '" data-name="' + t.name + '" data-count="' + t.count + '">' + t.name + '（' + t.code + '）</option>'; }).join(''),
        '        </select>',
        '      </div>',
        '      <span class="odm-task-tip" id="onlineDevTaskTip">选择任务后才能选择开发方式</span>',
        '    </div>',
        '    <div class="odm-mode-area locked" id="onlineDevModeArea">',
        '      <div class="odm-sub-line" id="onlineDevSubLine">请先选择开发任务，再选择开发方式</div>',
        '      <div class="odm-grid">',
        '        <div class="odm-card">',
        '          <div class="odm-top"><div class="odm-icon guide">向导</div><div><div class="odm-title">向导模式</div><div class="odm-sub">选表建接口 · 不写 SQL</div></div></div>',
        '          <div class="odm-desc">从任务加工资源里选表、勾字段、配条件和排序，平台按所选表与字段生成 SELECT。适合标准化明细查询。</div>',
        '          <ul class="odm-list">',
        '            <li>输出列严格来自任务授权列，范围不会被扩大</li>',
        '            <li>支持同源多表关联（≤3 张），不做聚合与子查询</li>',
        '            <li>字段、条件、排序、分页全部可视化配置</li>',
        '          </ul>',
        '          <div class="odm-foot"><a id="onlineDevLinkWizard" href="#" class="odm-btn">进入向导模式</a></div>',
        '        </div>',
        '        <div class="odm-card">',
        '          <div class="odm-top"><div class="odm-icon sql">SQL</div><div><div class="odm-title">SQL 模式</div><div class="odm-sub">写 SQL 建接口 · 需要会写 SELECT</div></div></div>',
        '          <div class="odm-desc">手写单条 SELECT，参数写成 #{参数名} 命名占位符；* 会按任务授权字段展开为显式列；平台统一做授权与写操作校验。</div>',
        '          <ul class="odm-list">',
        '            <li>支持 JOIN、聚合、子查询与复杂表达式</li>',
        '            <li>引用表必须在任务加工资源内，跨源与写操作直接拒绝</li>',
        '            <li>分页由平台追加，SQL 中禁止手写 LIMIT / OFFSET</li>',
        '          </ul>',
        '          <div class="odm-foot"><a id="onlineDevLinkSql" href="#" class="odm-btn">进入 SQL 模式</a></div>',
        '        </div>',
        '      </div>',
        '      <div class="odm-notice">开发方式只决定接口怎么创建；审批、版本与网关执行的规则两种方式完全一致。</div>',
        '    </div>',
        '  </div>',
        '  <div class="px-6 py-4 border-t border-gray-100 flex justify-end gap-3 shrink-0">',
        '    <button class="px-5 h-8 border border-gray-300 rounded text-[#606266] hover:text-[#1c7ffd] hover:border-[#1c7ffd] transition-colors text-sm bg-white" onclick="closeOnlineDevModal()">取 消</button>',
        '  </div>',
        '</div>'
    ].join('\n');
    document.body.appendChild(overlay);

    var taskSelect = document.getElementById('onlineDevTaskSelect');
    var modeArea = document.getElementById('onlineDevModeArea');
    var step1El = document.getElementById('onlineDevStep1');
    var step2El = document.getElementById('onlineDevStep2');
    var tipEl = document.getElementById('onlineDevTaskTip');
    var subLine = document.getElementById('onlineDevSubLine');
    var linkWizard = document.getElementById('onlineDevLinkWizard');
    var linkSql = document.getElementById('onlineDevLinkSql');

    function applyTask() {
        var code = taskSelect.value;
        if (!code) {
            step1El.className = 'odm-step active';
            step2El.className = 'odm-step';
            modeArea.classList.add('locked');
            subLine.textContent = '请先选择开发任务，再选择开发方式';
            tipEl.textContent = '选择任务后才能选择开发方式';
            linkWizard.removeAttribute('href');
            linkSql.removeAttribute('href');
            return;
        }
        var opt = taskSelect.options[taskSelect.selectedIndex];
        var name = opt.getAttribute('data-name');
        var count = opt.getAttribute('data-count');
        step1El.className = 'odm-step done';
        step2El.className = 'odm-step active';
        modeArea.classList.remove('locked');
        subLine.textContent = '所属任务 ' + name + ' · ' + code + (count ? ' · 加工资源 ' + count + ' 张' : '') + '；两种方式都在任务加工资源的授权范围内取数';
        tipEl.textContent = '已选择，可进入开发';
        linkWizard.setAttribute('href', 'online_dev_workbench.html?mode=wizard&taskCode=' + code);
        linkSql.setAttribute('href', 'online_dev_workbench.html?mode=sql&taskCode=' + code);
    }

    taskSelect.addEventListener('change', applyTask);
    applyTask();

    overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeOnlineDevModal();
    });

    /* lock 为 true 时表示从任务详情进入：默认选中任务并锁定，不可切换 */
    window.openOnlineDevModal = function (lock) {
        if (lock) {
            taskSelect.value = TASKS[0].code;
            taskSelect.disabled = true;
            taskSelect.title = '已按当前任务锁定，不可切换';
        } else {
            taskSelect.value = '';
            taskSelect.disabled = false;
            taskSelect.title = '';
        }
        applyTask();
        overlay.classList.remove('hidden');
    };

    window.closeOnlineDevModal = function () {
        overlay.classList.add('hidden');
    };
})();
