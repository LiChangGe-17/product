const app = document.getElementById("app");
const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");

// 计算剩余保质期
function getDateDiff(date1) {
    const now = new Date();
    const expire = new Date(date1);
    const diff = expire - now;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

// 加载产品数据
fetch("products.json")
    .then(res => res.json())
    .then(data => {
        // 无id：显示产品列表
        if (!id) {
            let html = `<div class="card"><div class="title">南川农产品溯源列表</div>`;
            data.forEach(item => {
                html += `
                    <div class="list-item" onclick="window.location.href='?id=${item.id}'">
                        ${item.name}
                    </div>`;
            });
            html += `</div>`;
            app.innerHTML = html;
            return;
        }

        // 根据id匹配产品
        const product = data.find(i => i.id === id);
        if (!product) {
            app.innerHTML = `<div class="card"><div class="title">未找到该食品溯源信息</div></div>`;
            return;
        }

        const leftDays = getDateDiff(product.expireDate);

        // 严格按照作业要求，渲染全部字段
        let html = `
            <div class="card">
                <div class="title">食品溯源详情</div>
                <img src="${product.image}" class="food-img">
                <div class="safe-tag">${product.safeLevel}</div>

                <div class="info-row"><div class="label">食品名称</div><div class="value">${product.name}</div></div>
                <div class="info-row"><div class="label">产品编号</div><div class="value">${product.productNo}</div></div>
                <div class="info-row"><div class="label">生产批次</div><div class="value">${product.batch}</div></div>
                <div class="info-row"><div class="label">产地</div><div class="value">${product.origin}</div></div>
                <div class="info-row"><div class="label">生产日期</div><div class="value">${product.produceDate}</div></div>
                <div class="info-row"><div class="label">保质期至</div><div class="value">${product.expireDate}</div></div>
                <div class="info-row"><div class="label">剩余保质期</div><div class="value expire">${leftDays} 天</div></div>
                <div class="info-row"><div class="label">检测结果</div><div class="value">${product.testResult}</div></div>

                <div style="margin-top:20px;font-weight:bold;color:#2d8cf0;">📦 物流信息</div>
                <div class="timeline">
        `;

        // 渲染物流时间轴
        product.logistics.forEach(item => {
            html += `
                <div class="time-item">
                    <div class="time">${item.time}</div>
                    <div>${item.info}</div>
                </div>`;
        });

        html += `
                </div>
                <div class="conclusion">✅ 溯源结论：${product.conclusion}</div>
            </div>`;

        app.innerHTML = html;
    })
    .catch(() => {
        app.innerHTML = `<div class="card"><div class="title">数据加载失败，请检查文件</div></div>`;
    });