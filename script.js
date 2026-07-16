// =============================
// MONITORING SAKIP
// =============================

const textareas = document.querySelectorAll(".notula");
const links = document.querySelectorAll(".bukti");
const statusCells = document.querySelectorAll(".status");

const progressFill = document.getElementById("progressFill");
const persentase = document.getElementById("persentase");
const selesai = document.getElementById("selesai");

const TOTAL = textareas.length * 2;

// =============================
// TAB MENU
// =============================

function openTab(tabName){

    const contents = document.querySelectorAll(".tabContent");

    contents.forEach(item=>{
        item.style.display="none";
    });

    document.getElementById(tabName).style.display="block";

    const tabs=document.querySelectorAll(".tab");

    tabs.forEach(btn=>{
        btn.classList.remove("active");
    });

    event.target.classList.add("active");

}

// =============================
// HITUNG PROGRESS
// =============================

function hitungProgress(){

    let totalIsi=0;

    textareas.forEach((area,index)=>{

        const notula = area.value.trim();

        const link = links[index].value.trim();

        let status="Belum";

        if(notula!==""){
            totalIsi++;
        }

        if(link!==""){
            totalIsi++;
        }

        if(notula==="" && link===""){

            status="Belum";

            statusCells[index].className="status belum";

        }

        else if(notula!=="" && link!==""){

            status="Selesai";

            statusCells[index].className="status selesai";

        }

        else{

            status="Proses";

            statusCells[index].className="status proses";

        }

        statusCells[index].innerHTML=status;

    });

    let persen=Math.round((totalIsi/TOTAL)*100);

    progressFill.style.width=persen+"%";

    persentase.innerHTML=persen+"%";

    selesai.innerHTML=totalIsi;

    simpanData();

}

// =============================
// SIMPAN DATA
// =============================

function simpanData(){

    const data=[];

    textareas.forEach((area,index)=>{

        data.push({

            notula:area.value,

            link:links[index].value

        });

    });

    localStorage.setItem(
        "sakipMonitoring",
        JSON.stringify(data)
    );

}

// =============================
// LOAD DATA
// =============================

function loadData(){

    const data=
    JSON.parse(
        localStorage.getItem("sakipMonitoring")
    );

    if(!data) return;

    data.forEach((item,index)=>{

        textareas[index].value=item.notula;

        links[index].value=item.link;

    });

    hitungProgress();

}

// =============================
// EVENT
// =============================

textareas.forEach(area=>{

    area.addEventListener("input",hitungProgress);

});

links.forEach(link=>{

    link.addEventListener("input",hitungProgress);

});

// =============================

loadData();

hitungProgress();