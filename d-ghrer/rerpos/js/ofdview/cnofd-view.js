// ====================================================================
// ========================== 优化后的完整代码 ==========================
// ====================================================================

// 辅助函数：处理非迭代对象（保持原代码的兼容性）
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true, err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }

// 辅助函数：处理不支持迭代的对象（保持原代码的兼容性）
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

// 辅助函数：将类数组对象转为数组（保持原代码的兼容性）
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }

// ====================================================================
// 事件绑定优化：直接传入函数引用
// ====================================================================
$("#openFile").click(openFile);
$("#file").change(fileChanged);
$("#zoomIn").click(zoomIn);
$("#zoomOut").click(zoomOut);
$("#zoomValue").change(zoomChange);
$("#firstPage").click(firstPage);
$("#prePage").click(prePage);
$("#nextPage").click(nextPage);
$("#lastPage").click(lastPage);
$("#print").click(print);
$("#main").scroll(scrool);

window.onresize = function() {
    return function() {
        var contentDiv = document.getElementById("content");
        var nowleft = 0;
        if (contentDiv.childNodes[0]) nowleft = contentDiv.childNodes[0].offsetLeft;
    }();
};


//监听整个页面的 copy 事件
document.addEventListener('copy', function(event) {
    var clipboardData = event.clipboardData || window.clipboardData;
    if (!clipboardData) return;

    var text = window.getSelection().toString();

    if (text) {
        var copytext = text.replace(/\n|\r/g, ""); //去除换行符

        if (window.clipboardData) { // Internet Explorer
            window.clipboardData.setData("Text", copytext);
        } else {
            var newdiv = document.createElement('div');
            newdiv.style.position = 'absolute';
            newdiv.style.left = '-99999px';

            var body_element = document.getElementsByTagName('body')[0];
            body_element.appendChild(newdiv);
            newdiv.innerHTML = copytext;

            window.getSelection().selectAllChildren(newdiv);

            window.setTimeout(function() {
                body_element.removeChild(newdiv);
            }, 0);
        }
    }
});


// 手机端，隐藏缩放比例选择框，打开文件和打印按钮
if (true) {
    if (document.getElementById("firstPage")) document.getElementById("firstPage").style.display = "none";
    if (document.getElementById("prePage")) document.getElementById("prePage").style.display = "none";
    if (document.getElementById("nextPage")) document.getElementById("nextPage").style.display = "none";
    if (document.getElementById("pageInfo")) document.getElementById("pageInfo").style.display = "none";
    if (document.getElementById("lastPage")) document.getElementById("lastPage").style.display = "none";
    if (document.getElementById("separator2")) document.getElementById("separator2").style.display = "none";
    if (document.getElementById("print")) document.getElementById("print").style.display = "none";
    if (document.getElementById("separator1")) document.getElementById("separator1").style.display = "none";
}

// 判断手机端还是PC端
function isMobile() {
    var flag = navigator.userAgent.match(/(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i);
    return flag;
}
// 判断是否IE浏览器
function isIE() {
    var navigator = window.navigator.userAgent;
    if (navigator.indexOf("MSIE") > 0 || navigator.indexOf("Trident") > 0) {
        return true;
    }
    return false;
}

this.screenWidth = document.body.clientWidth;

// cnofd提供浏览器端和服务端两种OFD版式文件的解析渲染模式。
// 服务器渲染模式；浏览器端渲染时，请注释以下两行代码
//Object(cnofd["setRenderMode"])("Server");
//Object(cnofd["setServerUrl"])("http://localhost:8080/api/ofdrender/");

data = function data() {
    return {
        leftMenuWidth: 0,
        ofdBase64: null,
        pageIndex: 1,
        pageCount: 0,
        title: null,
        value: null,
        ofdDoc: null,
        screenWidth: document.body.clientWidth,
        ofdDiv: null,
        isFont: false
    };
}
// 确保全局变量被初始化
// 检查并初始化未被 data 函数或 let/var/const 声明的全局变量
if (typeof this.pageZoomScale === 'undefined') this.pageZoomScale = "1.0";

this.pageZoomScale = "1.0";
cnofd["setScaleValue"](this.pageZoomScale);
var scale = getQueryVariable("scale"); // 使用新的函数
if (scale && (scale == "width" || Number(scale))) {
    this.pageZoomScale = scale;
    cnofd["setScaleValue"](scale);
}

var file = getQueryVariable("file"); // 使用新的函数
if (file) loadOfdFile(file);

if (scale && (scale == "width" || Number(scale))) {
    var selectZoom = document.getElementById("zoomValue");

    selectZoom.selectedIndex = -1;
    if (this.pageZoomScale == "width") {
        selectZoom.selectedIndex = 0;
    } else {
        for (var i = 1; i < selectZoom.length; i++) {
            if (Math.abs(this.pageZoomScale - selectZoom.options[i].value) < 0.01) {
                selectZoom.selectedIndex = i;
                break;
            }
        }
    }
}

// ====================================================================
// 【核心修改】修复 getQueryVariable 函数以正确处理 URL 中的等号 (=)
// ====================================================================
function getQueryVariable(variable) {
    var query = window.location.search.substring(1); // 不需要 decodeURIComponent，因为 split('&') 之前的值是编码后的
    var vars = query.split("&");
    for (var i = 0; i < vars.length; i++) {
        var pair = vars[i];
        
        // 查找第一个 = 的位置
        var equalsIndex = pair.indexOf("=");
        
        // 如果找不到 = 或者 = 在开头，则跳过
        if (equalsIndex === -1 || equalsIndex === 0) continue; 
        
        // 提取并解码参数名称 (key)
        var key = decodeURIComponent(pair.substring(0, equalsIndex));
        
        if (key === variable) {
            // 提取并解码参数值 (value)，即第一个 = 之后的所有内容
            var value = pair.substring(equalsIndex + 1);
            
            // 因为 file 的值可能是另一个完整的 URL，包含 ? 和 =，所以这里只对整个值进行一次解码
            return decodeURIComponent(value); 
        }
    }
    return false;
}

// ====================================================================
// 增加 alert 弹窗函数，避免原代码中 that.alert 未定义的问题
// ====================================================================
function alert(message) {
    console.error(message);
    window.alert(message);
}


function loadOfdFile(ofdFile) {
    var that = this;
    getOfdDocument(ofdFile, this.screenWidth, this.pageZoomScale); // 调用时不再使用 that/this

    setPageInfo();
}

function openFile() {
    this.isFont = false;
    this.file = null;
    $("#file")[0].click();
}

function fileChanged() {
    this.file = $("#file")[0].files[0];
    if (this.file == null)
        return;

    var ext = this.file.name.replace(/.+\./, "");

    if (["ofd"].indexOf(ext) === -1) {
        alert("仅支持ofd文件类型！"); // 使用 alert 函数
        return;
    }

    if (this.file.size > 10 * 1024 * 1024) {
        alert("文件大小超过10MB！"); // 使用 alert 函数
        return;
    }

    Object(cnofd["setScaleValue"])(this.pageZoomScale);
    var selectZoom = document.getElementById("zoomValue");
    if (selectZoom)
        selectZoom.value = this.pageZoomScale;

    var that = this;
    var reader = new FileReader();
    reader.readAsDataURL(this.file);

    reader.onload = function(e) {
        that.ofdBase64 = e.target.result.split(",")[1];
    };

    getOfdDocument(this.file, this.screenWidth, this.pageZoomScale); // 调用时不再使用 that/this
}

function getOfdDocument(file, screenWidth, pageZoomScale) {
    var that = this;

    $("#loading").show();

    var contentDiv = document.getElementById("content");
    contentDiv.innerHTML = "";
    Object(cnofd["ofdParse"])({
        ofd: file,
        success: function success(res) {
            that.ofdDoc = res;
            that.pageIndex = 1;
            that.pageCount = res.pageCount;
            if (pageZoomScale == "width") {
                var divs = Object(cnofd["ofdRender"])(res, screenWidth);
                that.displayOfdDiv(divs);
            } else {
                var divs = Object(cnofd["ofdRenderByScale"])(res, screenWidth, pageZoomScale);
                that.displayOfdDiv(divs);
            }
            $("#loading").hide();
        },
        fail: function fail(error) {
            $("#loading").hide();
            
            // 优化错误提示：直接使用定义的 alert 函数
            alert("OFD打开失败！\n" + error); 
        }
    });
}

// 新增：生成水印元素的函数
function createWatermark() {
    const watermarkContainer = document.createElement('div');
    watermarkContainer.style.position = 'absolute';
    watermarkContainer.style.top = '0';
    watermarkContainer.style.left = '0';
    watermarkContainer.style.width = '100%';
    watermarkContainer.style.height = '100%';
    watermarkContainer.style.pointerEvents = 'none'; // 不影响底层交互
    watermarkContainer.style.display = 'flex';
    watermarkContainer.style.flexWrap = 'wrap';
    watermarkContainer.style.alignItems = 'center';
    watermarkContainer.style.justifyContent = 'center';
    watermarkContainer.style.opacity = '0.2';
    watermarkContainer.style.fontSize = '24px';
    watermarkContainer.style.color = '#999';
    watermarkContainer.style.transform = 'rotate(-15deg)';

    // 生成重复的水印文字网格
    const cols = 3;
    const rows = 3;
    const cellWidth = '33.33%';
    const cellHeight = '33.33%';
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const watermarkText = document.createElement('div');
            watermarkText.style.width = cellWidth;
            watermarkText.style.height = cellHeight;
            watermarkText.style.display = 'flex';
            watermarkText.style.alignItems = 'center';
            watermarkText.style.justifyContent = 'center';
            watermarkText.textContent = 'cnofd';
            watermarkContainer.appendChild(watermarkText);
        }
    }
    return watermarkContainer;
}

function displayOfdDiv(divs) {
    var contentDiv = document.getElementById("content");
    contentDiv.innerHTML = "";

    var _iterator3 = _createForOfIteratorHelper(divs),
        _step3;

    try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
            var div = _step3.value;
            // 为每个页面div添加水印
            const watermark = createWatermark();
            div.style.position = 'relative'; // 确保水印相对页面定位
            div.appendChild(watermark);
            contentDiv.appendChild(div);
        }
    } catch (err) {
        _iterator3.e(err);
    } finally {
        _iterator3.f();
    }

    setPageInfo();
}

function zoomIn() {
    var selectZoom = document.getElementById("zoomValue");
    if (selectZoom.selectedIndex > 1) {
        selectZoom.selectedIndex = selectZoom.selectedIndex - 1;

        Object(cnofd["setScaleValue"])(selectZoom.options[selectZoom.selectedIndex].value);
        var divs = Object(cnofd["ofdRenderByScale"])(this.ofdDoc);
        if (divs) {
            this.displayOfdDiv(divs);
        } else {
            this.getOfdDocument(this.file, this.screenWidth);
        }
    }
}

function zoomOut() {
    var selectZoom = document.getElementById("zoomValue");
    if (selectZoom.selectedIndex < selectZoom.length - 1) {
        selectZoom.selectedIndex = selectZoom.selectedIndex + 1;
        if (selectZoom.selectedIndex == 0) selectZoom.selectedIndex = 1;

        Object(cnofd["setScaleValue"])(selectZoom.options[selectZoom.selectedIndex].value);
        var divs = Object(cnofd["ofdRenderByScale"])(this.ofdDoc);
        if (divs) {
            this.displayOfdDiv(divs);
        } else {
            this.getOfdDocument(this.file, this.screenWidth);
        }
    }
}

function zoomChange() {
    var selectZoom = document.getElementById("zoomValue");
    if (selectZoom.options[selectZoom.selectedIndex].value == "width") {
        Object(cnofd["setScaleValue"])(selectZoom.options[selectZoom.selectedIndex].value);
        var divs = Object(cnofd["ofdRender"])(this.ofdDoc, this.screenWidth);
        if (divs) {
            this.displayOfdDiv(divs);
        } else {
            this.getOfdDocument(this.file, this.screenWidth);
        }
    } else {
        Object(cnofd["setScaleValue"])(selectZoom.options[selectZoom.selectedIndex].value);
        var divs = Object(cnofd["ofdRenderByScale"])(this.ofdDoc);
        if (divs) {
            this.displayOfdDiv(divs);
        } else {
            this.getOfdDocument(this.file, this.screenWidth);
        }
    }
}

function scrool() {
    var contentDiv = document.getElementById("content");

    var contentDiv1 = contentDiv.firstElementChild;

    // 优化：使用 || 0 避免在 getBoundingClientRect() 为空时 NaN
    var scrolled = (contentDiv1 && contentDiv1.getBoundingClientRect() ? contentDiv1.getBoundingClientRect().top : 0) - 60;
    var top = 0;
    var index = 0;

    for (var i = 0; i < contentDiv.childElementCount; i++) {
        var contentDiv2 = contentDiv.children.item(i);

        // 优化：确保样式值存在，否则默认为 0
        var height = contentDiv2 && contentDiv2.style.height ? contentDiv2.style.height.replace("px", "") : 0;
        var margin = contentDiv2 && contentDiv2.style.marginBottom ? contentDiv2.style.marginBottom.replace("px", "") : 0;
        
        top += Math.abs(Number(height)) + Math.abs(Number(margin));

        if (Math.abs(scrolled) < top) {
            index = i;
            break;
        }
    }

    this.pageIndex = index + 1;

    setPageInfo();
}

function setPageInfo() {
    // 优化：使用 !== null 进行严格比较
    if (this.pageCount !== null && this.pageCount > 0) {
        $("#pageInfo")[0].innerText = this.pageIndex + "/" + this.pageCount;
    }
}

function prePage() {
    var contentDiv = document.getElementById("content");
    var ele = contentDiv.children.item(this.pageIndex - 2);
    ele && ele.scrollIntoView(true); // 简化可选链式调用
    ele ? this.pageIndex = this.pageIndex - 1 : "";

    setPageInfo();
}

function firstPage() {
    var contentDiv = document.getElementById("content");
    var ele = contentDiv.firstElementChild;
    ele && ele.scrollIntoView(true); // 简化可选链式调用
    ele ? this.pageIndex = 1 : "";

    setPageInfo();
}

function nextPage() {
    var contentDiv = document.getElementById("content");
    var ele = contentDiv.children.item(this.pageIndex);
    ele && ele.scrollIntoView(true); // 简化可选链式调用
    ele ? ++this.pageIndex : "";

    setPageInfo();
}

function lastPage() {
    var contentDiv = document.getElementById("content");
    var ele = contentDiv.children.item(contentDiv.childElementCount - 1);
    ele && ele.scrollIntoView(true); // 简化可选链式调用
    ele ? this.pageIndex = contentDiv.childElementCount : "";

    setPageInfo();
}

function print() {
    var contentDiv = document.getElementById("content");
    var contentDivChilds = contentDiv.children;
    var list = [];

    for (var i = 0; i < contentDivChilds.length; i++) {
        var ele = contentDivChilds.item(i);
        list.push(ele.cloneNode(true));
        this.percentage = i / contentDivChilds.length;
    }

    if (list.length > 0) {
        if (!isIE()) {
            var mywindow = window.open("打印窗口", "_blank");
            mywindow.document.write('<!DOCTYPE html><html><head>' +
                '<style media="print">.page-break { page-break-inside: avoid; page-break-after: always; }</style>' +
                '</head><body></body></html>');
            var documentBody = mywindow.document.body;
            var _iterator2 = _createForOfIteratorHelper(list),
                _step2;

            try {
                for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
                    var canvas = _step2.value;
                    canvas.style.margin = "";
                    canvas.style.boxShadow = "";
                    documentBody.appendChild(canvas);
                }
            } catch (err) {
                _iterator2.e(err);
            } finally {
                _iterator2.f();
            }

            mywindow.focus();
            mywindow.print();
            mywindow.close();

        } else {
            var printhtml = "";
            for (var i = 0; i < list.length; i++) {
                var canvas = list[i];
                canvas.style.margin = "";
                canvas.style.boxShadow = "";
                printhtml = printhtml + canvas.outerHTML;
            }
            printIE(printhtml);
        }
    }
}

function printIE(printhtml) {
    var iframe = document.createElement("iframe");
    iframe.id = "printf";
    iframe.style.width = "0";
    iframe.style.display = "none"
    iframe.style.height = "0";
    iframe.style.border = "none";

    document.body.appendChild(iframe);

    setTimeout(function() {
            iframe.contentDocument.write(" <script type='text/javascript'>  window.onload = function() { document.execCommand('print'); } </script> " + printhtml);
            iframe.contentDocument.close();
        },
        100)
}