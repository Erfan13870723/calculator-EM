var x = "";
var afterEqual = false;

function update() {
    if (x == "")
        document.getElementById("screen").innerHTML = "0";
    else
        document.getElementById("screen").innerHTML = x;
}

function addNum(n) {
    if(afterEqual){
        x = "";
        afterEqual = false;
    }
    x = x + n;
    update();
}

function addOp(op) {
    afterEqual = false;
    x = x + op;
    update();
}

function clearAll() {
    x = "";
    update();
}

function backspace() {
    var temp = "";
    for (var i = 0; i < x.length - 1; i++) {
        temp = temp + x[i];
    }
    x = temp;
    update();
}

function doPow(){
    afterEqual = false;
    x = x +"^";
    update();
}

function doEqual() {
    var pos = -1;

    for (var i = 0; i < x.length; i++) {
        if (x[i] == "^") {
            pos = i;
            break;
        }
    }
    if (pos != -1) {
        var base = "";
        var exp = "";

        for (var i = 0; i < pos; i++) {
            base = base + x[i];
        }

        for (var i = pos + 1; i < x.length; i++) {
            exp = exp + x[i];
        }

        var b = Number(base);
        var e = Number(exp);

        if (base == "" || exp == "") {
            return;
        }

        var result = 1;
        for (var i = 0; i < e; i++) {
            result = result * b;
        }

        x = result + "";
        afterEqual = true;
        update();
        return;
    }

    var result = 0;
    var lastOp = "+";
    var num = "";

    for (var i = 0; i < x.length; i++) {
        var c = x[i];
        if (c == "+" || c == "-" || c == "*" || c == "/") {
            result = calc(result, Number(num), lastOp);
            lastOp = c;
            num = "";
        } else {
            num = num + c;
        }
    }

    result = calc(result, Number(num), lastOp);

    x = result + "";
    afterEqual = true;
    update();
}

function calc(a, b, op) {
    if (op == "+") return a + b;
    if (op == "-") return a - b;
    if (op == "*") return a * b;
    if (op == "/") return a / b;
    return b;
}


function doSqrt() {
    x = Math.sqrt(parseFloat(x)) + "";
    update();

}

function doSin() {
    x = Math.sin(parseFloat(x)) + "";
    update();

}

function doCos() {
    x = Math.cos(parseFloat(x)) + "";
    update();

}

function doTan() {
    x = Math.tan(parseFloat(x)) + "";
    update();

}

function doLog() {
    x = Math.log(parseFloat(x)) + "";
    update();

}

function baseConv() {
    var n = parseInt(x);
    x = n.toString(2);
    update();
}

function showHelp() {
    document.getElementById("helpBox").style.display = "block";
}

function hideHelp() {
    document.getElementById("helpBox").style.display = "none";
}

var helpBox = document.getElementById("helpBox");
var showBtn = document.getElementById("showHelpBtn");
var closeBtn = document.getElementById("closeHelpBtn");


showBtn.onclick = function() {
    helpBox.style.display = "block";
    showBtn.style.display = "none";
};


closeBtn.onclick = function() {
    helpBox.style.display = "none";
    showBtn.style.display = "inline-block";
};