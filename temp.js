
const text = document.getElementById("numi");

const ck = document.getElementById("in1");
const fk = document.getElementById("in2");
const cf = document.getElementById("in3");

const resbtn = document.getElementById("rebtn");

const result = document.getElementById("result");

let temp;

function convert(){

    if(ck.checked)
    {
        temp=Number(text.value);
        temp=temp+273.15;
        result.textContent = temp + "°K";
 
    }
    else if(fk.checked){
        temp=Number(text.value);
        temp=(temp-32) * 5/9 + 273.15;
        result.textContent = temp + "°K";

    }
    else if(cf.checked){
        temp=Number(text.value);
        temp=temp * 9/5+32;
        result.textContent = temp + "°F";

    }
    else{
        result.textContent = "**Select a Unit";
    }

}

// resbtn.onclick = function(){
//     temp=0;
    
// }

