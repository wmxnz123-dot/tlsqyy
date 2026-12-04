const developerTopNavItems = [
    { id: 'workbench', label: '工作台', href: 'admin_workbench.html' },
    { id: 'resource', label: '数据资源中心', href: 'data_source_manage.html?nav=resource-source' },
    { id: 'sandbox', label: '数据沙箱', href: 'dept_quota_manage.html?nav=sandbox-quota-dept' },
    { id: 'devmanage', label: '开发中心', href: 'scene_center.html?nav=sandbox-task' },
    { id: 'model', label: '数据产品中心', href: 'model_market.html?nav=model-market' },
    { id: 'approval', label: '审批中心', href: 'data_resource_apply.html?nav=initiated-resource' },
    { id: 'monitor', label: '运营监控中心', href: 'call_alarm.html?nav=monitor-call' },
    { id: 'help', label: '运营管理中心', href: 'contract_apply.html?nav=contract-apply', badge: true }
];

const developerSideNavMap = {
    workbench: [
        { type: 'link', label: '管理工作台', href: 'admin_workbench.html', navKey: 'workbench-admin', icon: 'fa-chart-line' }
    ],
    resource: [
        {
            type: 'group',
            label: '数据接入',
            icon: 'fa-plug',
            children: [
                { type: 'link', label: '数据源管理', href: 'data_source_manage.html?nav=resource-source', navKey: 'resource-source', disabled: true },
                { type: 'link', label: '数据注册管理', href: 'own_data_manage.html?nav=resource-own', navKey: 'resource-own' },
                { type: 'link', label: '数据分类', href: '', navKey: 'resource-category', disabled: true }
            ]
        },
        {
            type: 'group',
            label: '数据申请',
            icon: 'fa-file-signature',
            children: [
                { type: 'link', label: '数据超市', href: 'resource_supermarket.html?nav=resource-market', navKey: 'resource-market' },
                { type: 'link', label: '已申请数据', href: 'applied_data_resources.html?nav=resource-applied', navKey: 'resource-applied' }
            ]
        },
        {
            type: 'group',
            label: '数据授权',
            icon: 'fa-key',
            children: [
                { type: 'link', label: '已授权数据', href: 'authorized_data_resources.html?nav=resource-authorized', navKey: 'resource-authorized' }
            ]
        }
    ],
    sandbox: [
        {
            type: 'group',
            label: '配额管理',
            icon: 'fa-chart-pie',
            children: [
                { type: 'link', label: '总配额管理', href: '', navKey: 'sandbox-quota-total', disabled: true },
                { type: 'link', label: '部门配额管理', href: 'dept_quota_manage.html?nav=sandbox-quota-dept', navKey: 'sandbox-quota-dept' }
            ]
        },
        {
            type: 'group',
            label: '正式区',
            icon: 'fa-server',
            children: [
                { type: 'link', label: '沙箱容器监控', href: '', navKey: 'sandbox-prod-container1', disabled: true },
                { type: 'link', label: '空间集群监控', href: '', navKey: 'sandbox-prod-cluster', disabled: true },
                { type: 'link', label: '沙箱容器监控', href: '', navKey: 'sandbox-prod-container2', disabled: true },
                { type: 'link', label: '库表授权管理', href: '', navKey: 'sandbox-prod-auth', disabled: true }
            ]
        },
        {
            type: 'group',
            label: '测试区',
            icon: 'fa-vial',
            children: [
                { type: 'link', label: '测试区使用说明', href: 'test_zone_guide.html?nav=sandbox-test-doc', navKey: 'sandbox-test-doc' },
                { type: 'link', label: '库表权限查看', href: '', navKey: 'sandbox-test-auth', disabled: true },
                { type: 'link', label: '库表资源查看', href: '', navKey: 'sandbox-test-resource-db', disabled: true },
                { type: 'link', label: '接口资源查看', href: '', navKey: 'sandbox-test-resource-api', disabled: true }
            ]
        }
    ],
    devmanage: [
        { type: 'link', label: '开发任务', href: 'scene_center.html?nav=sandbox-task', navKey: 'sandbox-task', icon: 'fa-list-check' },
        {
            type: 'group',
            label: '在线开发管理',
            icon: 'fa-code',
            children: [
                { type: 'link', label: '在线开发', href: 'online_dev_list.html?nav=sandbox-online-dev', navKey: 'sandbox-online-dev' },
                { type: 'link', label: '我的接口', href: 'my_api_list.html?nav=dev-my-api', navKey: 'dev-my-api' },
                { type: 'link', label: '接口清单', href: 'api_inventory.html?nav=dev-api-inventory', navKey: 'dev-api-inventory' }
            ]
        },
        {
            type: 'group',
            label: '模型管理',
            icon: 'fa-cube',
            children: [
                { type: 'link', label: '镜像仓库管理', href: 'image_repo_manage.html?nav=dev-model-repo', navKey: 'dev-model-repo' },
                { type: 'link', label: '镜像上传', href: 'image_upload.html?nav=dev-model-upload', navKey: 'dev-model-upload' },
                { type: 'link', label: '模型注册', href: 'model_deploy_list.html?nav=dev-model-register', navKey: 'dev-model-register' },
                { type: 'link', label: '已注册模型', href: 'deployed_model_list.html?nav=dev-model-registered', navKey: 'dev-model-registered' }
            ]
        },
        { type: 'link', label: '开发者管理', href: 'dev_team.html?nav=sandbox-dev-team', navKey: 'sandbox-dev-team', icon: 'fa-users' }
    ],
    model: [
        { type: 'link', label: '产品申请', href: 'model_market.html?nav=model-market', navKey: 'model-market', icon: 'fa-store' },
        { type: 'link', label: '已申请产品', href: 'model_applied.html?nav=model-applied', navKey: 'model-applied', icon: 'fa-file-signature' },
        { type: 'link', label: '已授权产品', href: 'model_authorized.html?nav=model-authorized', navKey: 'model-authorized', icon: 'fa-key' }
    ],
    approval: [
        {
            type: 'group',
            label: '已发起',
            icon: 'fa-paper-plane',
            children: [
                { type: 'link', label: '数据申请工单', href: 'data_resource_apply.html?nav=initiated-resource', navKey: 'initiated-resource' },
                { type: 'link', label: '模型注册工单', href: 'model_deploy_work_order.html?nav=initiated-deploy', navKey: 'initiated-deploy' },
                { type: 'link', label: '模型变更工单', href: 'model_change_work_order.html?nav=initiated-change', navKey: 'initiated-change' },
                { type: 'link', label: '模型申请工单', href: 'model_apply_work_order.html?nav=initiated-model-apply', navKey: 'initiated-model-apply' },
                { type: 'link', label: '配额申请工单', href: 'quota_apply_work_order.html?nav=initiated-quota', navKey: 'initiated-quota' }
            ]
        },
        {
            type: 'group',
            label: '待处理',
            icon: 'fa-clock',
            children: [
                { type: 'link', label: '数据资源审核', href: 'data_resource_audit.html?nav=pending-resource', navKey: 'pending-resource' },
                { type: 'link', label: '在线开发审核', href: 'online_dev_audit.html?nav=pending-online-dev', navKey: 'pending-online-dev' },
                { type: 'link', label: '模型注册审核', href: 'model_deploy_audit.html?nav=pending-deploy', navKey: 'pending-deploy' },
                { type: 'link', label: '模型变更审核', href: 'model_change_audit.html?nav=pending-change', navKey: 'pending-change' },
                { type: 'link', label: '模型申请审核', href: 'model_apply_audit.html?nav=pending-model-apply', navKey: 'pending-model-apply' },
                { type: 'link', label: '配额分配审核', href: 'quota_audit.html?nav=pending-quota', navKey: 'pending-quota' }
            ]
        }
    ],
    monitor: [
        { type: 'link', label: '数据源监控', href: '', navKey: 'monitor-datasource', disabled: true, icon: 'fa-database' },
        {
            type: 'group',
            label: '资源监控',
            icon: 'fa-desktop',
            children: [
                { type: 'link', label: '调用告警', href: 'call_alarm.html?nav=monitor-call', navKey: 'monitor-call' }
            ]
        },
        { type: 'link', label: '模型监控', href: '', navKey: 'monitor-model', disabled: true, icon: 'fa-chart-line' },
        { type: 'link', label: '配额告警', href: 'quota_alarm.html?nav=monitor-quota', navKey: 'monitor-quota', icon: 'fa-bell' }
    ],
    help: [
        {
            type: 'group',
            label: '合同管理',
            icon: 'fa-file-signature',
            badge: true,
            children: [
                { type: 'link', label: '合同录入', href: 'contract_apply.html?nav=contract-apply', navKey: 'contract-apply', badge: true },
                { type: 'link', label: '合同审核', href: 'contract_audit.html?nav=contract-audit', navKey: 'contract-audit', badge: true },
                { type: 'link', label: '合同管理', href: 'contract_manage.html?nav=contract-archive', navKey: 'contract-archive', badge: true }
            ]
        },
        { type: 'link', label: '帮助中心', href: 'help_center.html?nav=help', navKey: 'help', icon: 'fa-circle-question' }
    ]
};

const developerPathDefaults = {
    'admin_workbench.html': { group: 'workbench', navKey: 'workbench-admin' },
    'own_data_manage.html': { group: 'resource', navKey: 'resource-own' },
    'own_data_manage_add.html': { group: 'resource', navKey: 'resource-own' },
    'own_data_manage_add_step2.html': { group: 'resource', navKey: 'resource-own' },
    'resource_supermarket.html': { group: 'resource', navKey: 'resource-market' },
    'resource_supermarket_detail.html': { group: 'resource', navKey: 'resource-market' },
    'applied_data_resources.html': { group: 'resource', navKey: 'resource-applied' },
    'authorized_data_resources.html': { group: 'resource', navKey: 'resource-authorized' },
    'data_source_manage.html': { group: 'resource', navKey: 'resource-source' },
    'data_resource_apply.html': { group: 'approval', navKey: 'initiated-resource' },
    'dept_quota_manage.html': { group: 'sandbox', navKey: 'sandbox-quota-dept' },
    'quota_apply_work_order.html': { group: 'approval', navKey: 'initiated-quota' },
    'quota_audit.html': { group: 'approval', navKey: 'pending-quota' },
    'scene_center.html': { group: 'devmanage', navKey: 'sandbox-task' },
    'online_dev_list.html': { group: 'devmanage', navKey: 'sandbox-online-dev' },
    'online_dev_add.html': { group: 'devmanage', navKey: 'sandbox-online-dev' },
    'online_dev_workbench.html': { group: 'devmanage', navKey: 'sandbox-online-dev' },
    'online_dev.html': { group: 'devmanage', navKey: 'sandbox-online-dev' },
    'my_api_list.html': { group: 'devmanage', navKey: 'dev-my-api' },
    'scene_detail.html': { group: 'devmanage', navKey: 'sandbox-task' },
    'data_resources.html': { group: 'devmanage', navKey: 'sandbox-task' },
    'dev_team.html': { group: 'devmanage', navKey: 'sandbox-dev-team' },
    'dev_task_create.html': { group: 'devmanage', navKey: 'sandbox-task' },
    'image_repo_manage.html': { group: 'devmanage', navKey: 'dev-model-repo' },
    'image_upload.html': { group: 'devmanage', navKey: 'dev-model-upload' },
    'model_deploy_list.html': { group: 'devmanage', navKey: 'dev-model-register' },
    'model_deploy_add.html': { group: 'devmanage', navKey: 'dev-model-register' },
    'model_deploy_add_step2.html': { group: 'devmanage', navKey: 'dev-model-register' },
    'model_deploy_add_step3.html': { group: 'devmanage', navKey: 'dev-model-register' },
    'deployed_model_list.html': { group: 'devmanage', navKey: 'dev-model-registered' },
    'model_deploy_work_order.html': { group: 'approval', navKey: 'initiated-deploy' },
    'model_change_work_order.html': { group: 'approval', navKey: 'initiated-change' },
    'resource_alert.html': { group: 'monitor', navKey: 'monitor-call' },
    'call_alarm.html': { group: 'monitor', navKey: 'monitor-call' },
    'quota_alarm.html': { group: 'monitor', navKey: 'monitor-quota' },
    'help_center.html': { group: 'help', navKey: 'help' },
    'contract_apply.html': { group: 'help', navKey: 'contract-apply' },
    'contract_audit.html': { group: 'help', navKey: 'contract-audit' },
    'contract_manage.html': { group: 'help', navKey: 'contract-archive' },
    'data_resource_audit.html': { group: 'approval', navKey: 'pending-resource' },
    'online_dev_audit.html': { group: 'approval', navKey: 'pending-online-dev' },
    'model_deploy_audit.html': { group: 'approval', navKey: 'pending-deploy' },
    'model_change_audit.html': { group: 'approval', navKey: 'pending-change' },
    'model_apply_work_order.html': { group: 'approval', navKey: 'initiated-model-apply' },
    'model_apply_audit.html': { group: 'approval', navKey: 'pending-model-apply' },
    'model_change_record.html': { group: 'devmanage', navKey: 'dev-model-register' },
    'offline_model_list.html': { group: 'devmanage', navKey: 'dev-model-registered' },
    'capability_pack_list.html': { group: 'devmanage', navKey: 'dev-model-register' },
    'api_inventory.html': { group: 'devmanage', navKey: 'dev-api-inventory' },
    'model_market.html': { group: 'model', navKey: 'model-market' },
    'model_applied.html': { group: 'model', navKey: 'model-applied' },
    'model_authorized.html': { group: 'model', navKey: 'model-authorized' }
};

const developerNavKeyToGroup = {};

Object.keys(developerSideNavMap).forEach((groupId) => {
    developerSideNavMap[groupId].forEach((item) => {
        if (item.type === 'group') {
            item.children.forEach((child) => {
                developerNavKeyToGroup[child.navKey] = groupId;
            });
            return;
        }
        developerNavKeyToGroup[item.navKey] = groupId;
    });
});

function getDeveloperNavState() {
    const url = new URL(window.location.href);
    const currentPath = window.location.pathname.split('/').pop() || 'admin_workbench.html';
    const currentNav = url.searchParams.get('nav');
    const fallback = developerPathDefaults[currentPath] || developerPathDefaults['admin_workbench.html'];
    const activeGroup = currentNav ? (developerNavKeyToGroup[currentNav] || fallback.group) : fallback.group;
    const activeNav = currentNav || fallback.navKey;

    return {
        currentPath,
        activeGroup,
        activeNav
    };
}

function renderDeveloperTopNav(state) {
    const legacyContainer = document.getElementById('developer-top-nav');
    if (legacyContainer) {
        legacyContainer.classList.add('hidden');
    }

    const header = document.querySelector('body > header');
    if (!header || !header.firstElementChild || !header.lastElementChild) {
        return;
    }

    const headerLeft = header.firstElementChild;
    const headerRight = header.lastElementChild;

    header.classList.remove('justify-between', 'h-14');
    header.classList.add('gap-6', 'min-h-14', 'h-auto', 'py-2', 'flex-wrap');
    headerLeft.classList.add('shrink-0', 'whitespace-nowrap');
    headerRight.classList.add('shrink-0');

    let container = document.getElementById('developer-header-top-nav');
    if (!container) {
        container = document.createElement('div');
        container.id = 'developer-header-top-nav';
        container.className = 'ml-6 flex items-center gap-1 flex-wrap min-w-0 flex-1';
        header.insertBefore(container, headerRight);
    }

    container.innerHTML = developerTopNavItems.map((item) => {
        const isActive = item.id === state.activeGroup;
        return `
            <a
                href="${item.href}"
                class="px-3 h-[34px] inline-flex items-center rounded-md border transition-colors whitespace-nowrap text-[13px] ${
                    isActive
                        ? 'bg-white/18 border-white/30 text-white font-medium shadow-sm'
                        : 'border-transparent text-white/80 hover:text-white hover:bg-white/10'
                }"
            >
                ${item.label}
                ${item.badge ? '<span class="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#f5453f] text-white text-[10px] font-bold leading-none">新</span>' : ''}
            </a>
        `;
    }).join('');
}

window.toggleNavGroup = function(groupId) {
    const content = document.getElementById(`nav-group-content-${groupId}`);
    const arrow = document.getElementById(`nav-group-arrow-${groupId}`);
    if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        arrow.classList.remove('fa-angle-right');
        arrow.classList.add('fa-angle-down');
    } else {
        content.classList.add('hidden');
        arrow.classList.remove('fa-angle-down');
        arrow.classList.add('fa-angle-right');
    }
};

function renderDeveloperNavItem(item, state, isChild = false) {
    const isActive = item.navKey === state.activeNav;
    const paddingClass = isChild ? 'pl-11 pr-4 py-2.5' : 'px-4 py-3';
    const textClass = isChild ? 'text-[13px]' : 'text-[14px] font-medium';
    
    const iconHtml = !isChild && item.icon ? `<i class="fa-solid ${item.icon} w-5 text-center mr-2 text-lg"></i>` : '';

    if (item.disabled) {
        return `
            <div
                class="flex items-center ${paddingClass} text-[#c0c4cc] cursor-not-allowed transition-colors rounded-lg mx-2 my-0.5"
                title="暂无页面"
            >
                ${iconHtml}
                <span>${item.label}</span>
            </div>
        `;
    }

    return `
        <a
            href="${item.href}"
            class="flex items-center ${paddingClass} transition-colors rounded-lg mx-2 my-0.5 ${
                isActive
                    ? 'bg-blue-50 text-[#1c7ffd]'
                    : 'text-[#606266] hover:text-[#1c7ffd] hover:bg-gray-50'
            } ${textClass}"
        >
            ${iconHtml}
            <span>${item.label}</span>
            ${item.badge ? '<span class="inline-flex items-center justify-center w-4 h-4 ml-1.5 rounded-full bg-[#f5453f] text-white text-[10px] font-bold leading-none shrink-0">新</span>' : ''}
        </a>
    `;
}

function renderDeveloperSideNav(state) {
    const container = document.getElementById('developer-side-nav');
    if (!container) {
        return;
    }

    const sections = developerSideNavMap[state.activeGroup] || [];

    container.innerHTML = `
        <div class="flex flex-col py-2">
            ${sections.map((item, index) => {
                if (item.type === 'group') {
                    const groupActive = item.children.some((child) => child.navKey === state.activeNav);
                    const groupId = `group-${index}`;
                    
                    return `
                        <div class="flex flex-col mb-1">
                            <div 
                                class="flex items-center justify-between px-4 py-3 mx-2 rounded-lg cursor-pointer transition-colors ${groupActive ? 'text-[#1c7ffd]' : 'text-[#303133] hover:bg-gray-50'} font-medium text-[14px]"
                                onclick="toggleNavGroup('${groupId}')"
                            >
                                <div class="flex items-center">
                                    <i class="fa-solid ${item.icon || 'fa-folder'} w-5 text-center mr-2 text-lg"></i>
                                    <span>${item.label}</span>
                                    ${item.badge ? '<span class="inline-flex items-center justify-center w-4 h-4 ml-1.5 rounded-full bg-[#f5453f] text-white text-[10px] font-bold leading-none shrink-0">新</span>' : ''}
                                </div>
                                <i id="nav-group-arrow-${groupId}" class="fa-solid ${groupActive ? 'fa-angle-down' : 'fa-angle-right'} text-gray-400 text-xs transition-transform duration-200"></i>
                            </div>
                            <div id="nav-group-content-${groupId}" class="flex flex-col mt-0.5 ${groupActive ? '' : 'hidden'}">
                                ${item.children.map((child) => renderDeveloperNavItem(child, state, true)).join('')}
                            </div>
                        </div>
                    `;
                }
                return `<div class="mb-1">${renderDeveloperNavItem(item, state, false)}</div>`;
            }).join('')}
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    try {
        const state = getDeveloperNavState();
        renderDeveloperTopNav(state);
        renderDeveloperSideNav(state);
    } catch (e) {
        document.body.innerHTML += '<div style="color:red;z-index:9999;position:fixed;top:0;left:0;background:white;padding:20px;">' + e.toString() + ' ' + e.stack + '</div>';
    }
});
