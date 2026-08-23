
function popupanswer(target){
    let div = document.getElementById('answer-body')
    const innerstr ='<iframe style="width:100%;height:90%;margin-top:18px;position: absolute;border-top: solid;border-bottom: solid;" src="'+target+'"/>';
    div.innerHTML=innerstr;
    showdiv('answer');
}
function hidediv(divID){
    let div= document.getElementById(divID);
    let divclass = div.getAttribute('class');
    let update = divclass.replace('visible','hidden');
    div.setAttribute("class",update);
}
function showdiv(divID){
    let div= document.getElementById(divID);
    let divclass = div.getAttribute('class');
    let update = divclass.replace('hidden','visible');
    div.setAttribute("class",update);
}