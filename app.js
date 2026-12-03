// Formeln werden als einzelne Datensätze gepflegt. Neue Einträge können unten ergänzt werden.
const F=[
{id:"ohm",cat:"Gleichstrom",name:"Ohmsches Gesetz",eq:"U = R · I",v:{U:["Spannung","V"],R:["Widerstand","Ω"],I:["Stromstärke","A"]},s:{
U:{f:x=>x.R*x.I,e:"U = R · I",w:x=>[`Gegeben: R = ${x.R} Ω, I = ${x.I} A`,`Einsetzen: U = ${x.R} · ${x.I}`,`Ergebnis: U = ${x.R*x.I} V`]},
R:{f:x=>x.U/x.I,e:"R = U / I",w:x=>[`Umstellen: R = U / I`,`Einsetzen: R = ${x.U} / ${x.I}`,`Ergebnis: R = ${x.U/x.I} Ω`]},
I:{f:x=>x.U/x.R,e:"I = U / R",w:x=>[`Umstellen: I = U / R`,`Einsetzen: I = ${x.U} / ${x.R}`,`Ergebnis: I = ${x.U/x.R} A`]}}},
{id:"power",cat:"Gleichstrom",name:"Elektrische Leistung",eq:"P = U · I",v:{P:["Leistung","W"],U:["Spannung","V"],I:["Strom","A"]},s:{
P:{f:x=>x.U*x.I,e:"P = U · I",w:x=>[`Einsetzen: P = ${x.U} · ${x.I}`,`Ergebnis: P = ${x.U*x.I} W`]},
U:{f:x=>x.P/x.I,e:"U = P / I",w:x=>[`Umstellen: U = P / I`,`Ergebnis: U = ${x.P/x.I} V`]},
I:{f:x=>x.P/x.U,e:"I = P / U",w:x=>[`Umstellen: I = P / U`,`Ergebnis: I = ${x.P/x.U} A`]}}},
{id:"charge",cat:"Gleichstrom",name:"Elektrische Ladungsmenge",eq:"Q = I · t",v:{Q:["Ladung","C"],I:["Strom","A"],t:["Zeit","s"]},s:{
Q:{f:x=>x.I*x.t,e:"Q = I · t",w:x=>[`Einsetzen: Q = ${x.I} · ${x.t}`,`Ergebnis: Q = ${x.I*x.t} C`]},
I:{f:x=>x.Q/x.t,e:"I = Q / t",w:x=>[`Umstellen: I = Q / t`,`Ergebnis: I = ${x.Q/x.t} A`]},
t:{f:x=>x.Q/x.I,e:"t = Q / I",w:x=>[`Umstellen: t = Q / I`,`Ergebnis: t = ${x.Q/x.I} s`]}}},
{id:"work",cat:"Gleichstrom",name:"Elektrische Arbeit",eq:"W = P · t",v:{W:["Arbeit","J"],P:["Leistung","W"],t:["Zeit","s"]},s:{
W:{f:x=>x.P*x.t,e:"W = P · t",w:x=>[`Einsetzen: W = ${x.P} · ${x.t}`,`Ergebnis: W = ${x.P*x.t} J`]},
P:{f:x=>x.W/x.t,e:"P = W / t",w:x=>[`Umstellen: P = W / t`,`Ergebnis: P = ${x.W/x.t} W`]},
t:{f:x=>x.W/x.P,e:"t = W / P",w:x=>[`Umstellen: t = W / P`,`Ergebnis: t = ${x.W/x.P} s`]}}},
{id:"freq",cat:"Wechselstrom",name:"Frequenz / Periodendauer",eq:"f = 1 / T",v:{f:["Frequenz","Hz"],T:["Periodendauer","s"]},s:{
f:{f:x=>1/x.T,e:"f = 1 / T",w:x=>[`Einsetzen: f = 1 / ${x.T}`,`Ergebnis: f = ${1/x.T} Hz`]},
T:{f:x=>1/x.f,e:"T = 1 / f",w:x=>[`Umstellen: T = 1 / f`,`Ergebnis: T = ${1/x.f} s`]}}},
{id:"omega",cat:"Wechselstrom",name:"Kreisfrequenz",eq:"ω = 2 · π · f",v:{ω:["Kreisfrequenz","rad/s"],f:["Frequenz","Hz"]},s:{
ω:{f:x=>2*Math.PI*x.f,e:"ω = 2 · π · f",w:x=>[`Einsetzen: ω = 2 · π · ${x.f}`,`Ergebnis: ω = ${2*Math.PI*x.f} rad/s`]},
f:{f:x=>x.ω/(2*Math.PI),e:"f = ω / (2 · π)",w:x=>[`Umstellen: f = ω / (2 · π)`,`Ergebnis: f = ${x.ω/(2*Math.PI)} Hz`]}}},
{id:"cap",cat:"Kondensatoren",name:"Kapazität",eq:"C = Q / U",v:{C:["Kapazität","F"],Q:["Ladung","C"],U:["Spannung","V"]},s:{
C:{f:x=>x.Q/x.U,e:"C = Q / U",w:x=>[`Einsetzen: C = ${x.Q} / ${x.U}`,`Ergebnis: C = ${x.Q/x.U} F`]},
Q:{f:x=>x.C*x.U,e:"Q = C · U",w:x=>[`Umstellen: Q = C · U`,`Ergebnis: Q = ${x.C*x.U} C`]},
U:{f:x=>x.Q/x.C,e:"U = Q / C",w:x=>[`Umstellen: U = Q / C`,`Ergebnis: U = ${x.Q/x.C} V`]}}},
{id:"xc",cat:"Kondensatoren & Spulen",name:"Kapazitiver Blindwiderstand",eq:"XC = 1 / (2 · π · f · C)",v:{XC:["Blindwiderstand","Ω"],f:["Frequenz","Hz"],C:["Kapazität","F"]},s:{XC:{f:x=>1/(2*Math.PI*x.f*x.C),e:"XC = 1 / (2 · π · f · C)",w:x=>[`Einsetzen: XC = 1 / (2 · π · ${x.f} · ${x.C})`,`Ergebnis: XC = ${1/(2*Math.PI*x.f*x.C)} Ω`]}}},
{id:"xl",cat:"Kondensatoren & Spulen",name:"Induktiver Blindwiderstand",eq:"XL = 2 · π · f · L",v:{XL:["Blindwiderstand","Ω"],f:["Frequenz","Hz"],L:["Induktivität","H"]},s:{XL:{f:x=>2*Math.PI*x.f*x.L,e:"XL = 2 · π · f · L",w:x=>[`Einsetzen: XL = 2 · π · ${x.f} · ${x.L}`,`Ergebnis: XL = ${2*Math.PI*x.f*x.L} Ω`]}}},
{id:"p3",cat:"Drehstrom",name:"Drehstrom-Wirkleistung",eq:"P = √3 · U · I · cos(φ)",v:{P:["Wirkleistung","W"],U:["Leiterspannung","V"],I:["Leiterstrom","A"],c:["cos(φ)",""]},s:{P:{f:x=>Math.sqrt(3)*x.U*x.I*x.c,e:"P = √3 · U · I · cos(φ)",w:x=>[`Einsetzen: P = √3 · ${x.U} · ${x.I} · ${x.c}`,`Ergebnis: P = ${Math.sqrt(3)*x.U*x.I*x.c} W`]}}},
{id:"star",cat:"Drehstrom",name:"Sternschaltung – Leiterspannung",eq:"UL = √3 · UStr",v:{UL:["Leiterspannung","V"],UStr:["Strangspannung","V"]},s:{
UL:{f:x=>Math.sqrt(3)*x.UStr,e:"UL = √3 · UStr",w:x=>[`Einsetzen: UL = √3 · ${x.UStr}`,`Ergebnis: UL = ${Math.sqrt(3)*x.UStr} V`]},
UStr:{f:x=>x.UL/Math.sqrt(3),e:"UStr = UL / √3",w:x=>[`Umstellen: UStr = UL / √3`,`Ergebnis: UStr = ${x.UL/Math.sqrt(3)} V`]}}},
{id:"speed",cat:"Motoren",name:"Synchrondrehzahl",eq:"ns = 60 · f / p",v:{ns:["Synchrondrehzahl","min⁻¹"],f:["Frequenz","Hz"],p:["Polpaarzahl",""]},s:{ns:{f:x=>60*x.f/x.p,e:"ns = 60 · f / p",w:x=>[`Einsetzen: ns = 60 · ${x.f} / ${x.p}`,`Ergebnis: ns = ${60*x.f/x.p} min⁻¹`]}}},
{id:"slip",cat:"Motoren",name:"Motorschlupf",eq:"s = (ns − n) / ns · 100 %",v:{s:["Schlupf","%"],ns:["Synchrondrehzahl","min⁻¹"],n:["Rotordrehzahl","min⁻¹"]},s:{s:{f:x=>(x.ns-x.n)/x.ns*100,e:"s = (ns − n) / ns · 100 %",w:x=>[`Einsetzen: s = (${x.ns} − ${x.n}) / ${x.ns} · 100`,`Ergebnis: s = ${(x.ns-x.n)/x.ns*100} %`]}}},
{id:"pressure",cat:"Pneumatik",name:"Druck",eq:"p = F / A",v:{p:["Druck","Pa"],F:["Kraft","N"],A:["Fläche","m²"]},s:{
p:{f:x=>x.F/x.A,e:"p = F / A",w:x=>[`Einsetzen: p = ${x.F} / ${x.A}`,`Ergebnis: p = ${x.F/x.A} Pa`]},
F:{f:x=>x.p*x.A,e:"F = p · A",w:x=>[`Umstellen: F = p · A`,`Ergebnis: F = ${x.p*x.A} N`]},
A:{f:x=>x.F/x.p,e:"A = F / p",w:x=>[`Umstellen: A = F / p`,`Ergebnis: A = ${x.F/x.p} m²`]}}},
{id:"density",cat:"Leitungen",name:"Stromdichte",eq:"J = I / A",v:{J:["Stromdichte","A/mm²"],I:["Strom","A"],A:["Querschnitt","mm²"]},s:{J:{f:x=>x.I/x.A,e:"J = I / A",w:x=>[`Einsetzen: J = ${x.I} / ${x.A}`,`Ergebnis: J = ${x.I/x.A} A/mm²`]}}}
];

// Zusätzliche Formeln aus der Formelsammlung (Seiten 3–5).
// Jede Funktion unter "solve" beschreibt, welche Größe aus den übrigen berechnet wird.
function addFormula(id,cat,name,eq,vars,solve){
  const s={};
  for(const [key,fn] of Object.entries(solve)){
    s[key]={
      f:fn.f,
      e:fn.e,
      w:x=>{
        const values=Object.keys(vars).filter(k=>k!==key).map(k=>`${k} = ${x[k]} ${vars[k][1]||""}`).join(", ");
        return [`Gegeben: ${values}`,`Umgestellt: ${fn.e}`,`Einsetzen: ${fn.sub?fn.sub(x):fn.e}`,`Ergebnis: ${key} = ${Number(fn.f(x).toPrecision(8))} ${vars[key][1]||""}`];
      }
    };
  }
  F.push({id,cat,name,eq,v:vars,s});
}
const sol=(e,f,sub)=>({e,f,sub});
const V=(label,unit)=>[label,unit];

// 1. Lehrjahr – Grundlagen, Netzwerke und Leitungen
addFormula("p_i2r","Gleichstrom","Leistung am Widerstand (Strom)","P = I² · R",{P:V("Leistung","W"),I:V("Strom","A"),R:V("Widerstand","Ω")},{
 P:sol("P = I² · R",x=>x.I*x.I*x.R), I:sol("I = √(P / R)",x=>Math.sqrt(x.P/x.R)), R:sol("R = P / I²",x=>x.P/(x.I*x.I))});
addFormula("p_u2r","Gleichstrom","Leistung über Spannung und Widerstand","P = U² / R",{P:V("Leistung","W"),U:V("Spannung","V"),R:V("Widerstand","Ω")},{
 P:sol("P = U² / R",x=>x.U*x.U/x.R), U:sol("U = √(P · R)",x=>Math.sqrt(x.P*x.R)), R:sol("R = U² / P",x=>x.U*x.U/x.P)});
addFormula("work_uit","Gleichstrom","Elektrische Arbeit aus Spannung, Strom und Zeit","W = U · I · t",{W:V("Arbeit","J"),U:V("Spannung","V"),I:V("Strom","A"),t:V("Zeit","s")},{
 W:sol("W = U · I · t",x=>x.U*x.I*x.t), U:sol("U = W / (I · t)",x=>x.W/(x.I*x.t)), I:sol("I = W / (U · t)",x=>x.W/(x.U*x.t)), t:sol("t = W / (U · I)",x=>x.W/(x.U*x.I))});
addFormula("eff","Gleichstrom","Wirkungsgrad","η = (Pab / Pzu) · 100 %",{η:V("Wirkungsgrad","%"),Pab:V("Abgegebene Leistung","W"),Pzu:V("Zugeführte Leistung","W")},{
 η:sol("η = (Pab / Pzu) · 100",x=>x.Pab/x.Pzu*100),Pab:sol("Pab = η · Pzu / 100",x=>x.η*x.Pzu/100),Pzu:sol("Pzu = Pab · 100 / η",x=>x.Pab*100/x.η)});
addFormula("series_r","Widerstandsschaltungen","Gesamtwiderstand in Reihenschaltung","Rges = R1 + R2 + R3",{Rges:V("Gesamtwiderstand","Ω"),R1:V("Widerstand 1","Ω"),R2:V("Widerstand 2","Ω"),R3:V("Widerstand 3","Ω")},{
 Rges:sol("Rges = R1 + R2 + R3",x=>x.R1+x.R2+x.R3),R1:sol("R1 = Rges − R2 − R3",x=>x.Rges-x.R2-x.R3),R2:sol("R2 = Rges − R1 − R3",x=>x.Rges-x.R1-x.R3),R3:sol("R3 = Rges − R1 − R2",x=>x.Rges-x.R1-x.R2)});
addFormula("series_u","Widerstandsschaltungen","Gesamtspannung in Reihenschaltung","Uges = U1 + U2 + U3",{Uges:V("Gesamtspannung","V"),U1:V("Teilspannung 1","V"),U2:V("Teilspannung 2","V"),U3:V("Teilspannung 3","V")},{
 Uges:sol("Uges = U1 + U2 + U3",x=>x.U1+x.U2+x.U3),U1:sol("U1 = Uges − U2 − U3",x=>x.Uges-x.U2-x.U3),U2:sol("U2 = Uges − U1 − U3",x=>x.Uges-x.U1-x.U3),U3:sol("U3 = Uges − U1 − U2",x=>x.Uges-x.U1-x.U2)});
addFormula("series_i","Widerstandsschaltungen","Strom in Reihenschaltung","Iges = I1 = I2 = I3",{Iges:V("Gesamtstrom","A"),I1:V("Strom 1","A"),I2:V("Strom 2","A"),I3:V("Strom 3","A")},{
 Iges:sol("Iges = I1 = I2 = I3",x=>x.I1),I1:sol("I1 = Iges",x=>x.Iges),I2:sol("I2 = Iges",x=>x.Iges),I3:sol("I3 = Iges",x=>x.Iges)});
addFormula("parallel_r","Widerstandsschaltungen","Parallelschaltung – Gesamtwiderstand (3 Zweige)","1/Rges = 1/R1 + 1/R2 + 1/R3",{Rges:V("Gesamtwiderstand","Ω"),R1:V("Widerstand 1","Ω"),R2:V("Widerstand 2","Ω"),R3:V("Widerstand 3","Ω")},{
 Rges:sol("Rges = 1 / (1/R1 + 1/R2 + 1/R3)",x=>1/(1/x.R1+1/x.R2+1/x.R3)),R1:sol("R1 = 1 / (1/Rges − 1/R2 − 1/R3)",x=>1/(1/x.Rges-1/x.R2-1/x.R3)),R2:sol("R2 = 1 / (1/Rges − 1/R1 − 1/R3)",x=>1/(1/x.Rges-1/x.R1-1/x.R3)),R3:sol("R3 = 1 / (1/Rges − 1/R1 − 1/R2)",x=>1/(1/x.Rges-1/x.R1-1/x.R2))});
addFormula("parallel_two","Widerstandsschaltungen","Ersatzwiderstand von zwei parallelen Widerständen","Rges = (R1 · R2) / (R1 + R2)",{Rges:V("Gesamtwiderstand","Ω"),R1:V("Widerstand 1","Ω"),R2:V("Widerstand 2","Ω")},{
 Rges:sol("Rges = (R1 · R2) / (R1 + R2)",x=>x.R1*x.R2/(x.R1+x.R2)),R1:sol("R1 = (Rges · R2) / (R2 − Rges)",x=>x.Rges*x.R2/(x.R2-x.Rges)),R2:sol("R2 = (Rges · R1) / (R1 − Rges)",x=>x.Rges*x.R1/(x.R1-x.Rges))});
addFormula("parallel_u","Widerstandsschaltungen","Spannung in Parallelschaltung","Uges = U1 = U2",{Uges:V("Gesamtspannung","V"),U1:V("Spannung 1","V"),U2:V("Spannung 2","V")},{
 Uges:sol("Uges = U1 = U2",x=>x.U1),U1:sol("U1 = Uges",x=>x.Uges),U2:sol("U2 = Uges",x=>x.Uges)});
addFormula("parallel_i","Widerstandsschaltungen","Gesamtstrom in Parallelschaltung","Iges = I1 + I2 + I3",{Iges:V("Gesamtstrom","A"),I1:V("Strom 1","A"),I2:V("Strom 2","A"),I3:V("Strom 3","A")},{
 Iges:sol("Iges = I1 + I2 + I3",x=>x.I1+x.I2+x.I3),I1:sol("I1 = Iges − I2 − I3",x=>x.Iges-x.I2-x.I3),I2:sol("I2 = Iges − I1 − I3",x=>x.Iges-x.I1-x.I3),I3:sol("I3 = Iges − I1 − I2",x=>x.Iges-x.I1-x.I2)});
addFormula("conductor_rho","Leitungen","Leiterwiderstand mit spezifischem Widerstand","R = ρ · l / A",{R:V("Widerstand","Ω"),ρ:V("Spezifischer Widerstand","Ω·mm²/m"),l:V("Länge","m"),A:V("Querschnitt","mm²")},{
 R:sol("R = ρ · l / A",x=>x.ρ*x.l/x.A),ρ:sol("ρ = R · A / l",x=>x.R*x.A/x.l),l:sol("l = R · A / ρ",x=>x.R*x.A/x.ρ),A:sol("A = ρ · l / R",x=>x.ρ*x.l/x.R)});
addFormula("temp_r","Leitungen","Temperaturabhängigkeit des Widerstands","Rϑ = R20 · [1 + α · (ϑ − 20)]",{Rϑ:V("Widerstand bei Temperatur ϑ","Ω"),R20:V("Widerstand bei 20 °C","Ω"),α:V("Temperaturkoeffizient","1/K"),ϑ:V("Temperatur","°C")},{
 Rϑ:sol("Rϑ = R20 · [1 + α · (ϑ − 20)]",x=>x.R20*(1+x.α*(x.ϑ-20))),R20:sol("R20 = Rϑ / [1 + α · (ϑ − 20)]",x=>x.Rϑ/(1+x.α*(x.ϑ-20))),α:sol("α = (Rϑ/R20 − 1) / (ϑ − 20)",x=>(x.Rϑ/x.R20-1)/(x.ϑ-20)),ϑ:sol("ϑ = 20 + (Rϑ/R20 − 1) / α",x=>20+(x.Rϑ/x.R20-1)/x.α)});
addFormula("conductance","Leitungen","Elektrischer Leitwert aus Widerstand","G = 1 / R",{G:V("Leitwert","S"),R:V("Widerstand","Ω")},{G:sol("G = 1 / R",x=>1/x.R),R:sol("R = 1 / G",x=>1/x.G)});
addFormula("conductance_ui","Leitungen","Elektrischer Leitwert aus Spannung und Strom","G = I / U",{G:V("Leitwert","S"),I:V("Strom","A"),U:V("Spannung","V")},{
 G:sol("G = I / U",x=>x.I/x.U),I:sol("I = G · U",x=>x.G*x.U),U:sol("U = I / G",x=>x.I/x.G)});
addFormula("parallel_g","Leitungen","Gesamtleitwert in Parallelschaltung","Gges = G1 + G2 + G3",{Gges:V("Gesamtleitwert","S"),G1:V("Leitwert 1","S"),G2:V("Leitwert 2","S"),G3:V("Leitwert 3","S")},{
 Gges:sol("Gges = G1 + G2 + G3",x=>x.G1+x.G2+x.G3),G1:sol("G1 = Gges − G2 − G3",x=>x.Gges-x.G2-x.G3),G2:sol("G2 = Gges − G1 − G3",x=>x.Gges-x.G1-x.G3),G3:sol("G3 = Gges − G1 − G2",x=>x.Gges-x.G1-x.G2)});
addFormula("divider_u","Widerstandsschaltungen","Spannungsteiler","U1 = Uges · R1 / (R1 + R2)",{U1:V("Teilspannung","V"),Uges:V("Gesamtspannung","V"),R1:V("Widerstand 1","Ω"),R2:V("Widerstand 2","Ω")},{
 U1:sol("U1 = Uges · R1 / (R1 + R2)",x=>x.Uges*x.R1/(x.R1+x.R2)),Uges:sol("Uges = U1 · (R1 + R2) / R1",x=>x.U1*(x.R1+x.R2)/x.R1),R1:sol("R1 = U1 · R2 / (Uges − U1)",x=>x.U1*x.R2/(x.Uges-x.U1)),R2:sol("R2 = R1 · (Uges − U1) / U1",x=>x.R1*(x.Uges-x.U1)/x.U1)});
addFormula("divider_i1","Widerstandsschaltungen","Stromteiler – Strom im ersten Zweig","I1 = Iges · R2 / (R1 + R2)",{I1:V("Zweigstrom 1","A"),Iges:V("Gesamtstrom","A"),R1:V("Widerstand 1","Ω"),R2:V("Widerstand 2","Ω")},{
 I1:sol("I1 = Iges · R2 / (R1 + R2)",x=>x.Iges*x.R2/(x.R1+x.R2)),Iges:sol("Iges = I1 · (R1 + R2) / R2",x=>x.I1*(x.R1+x.R2)/x.R2),R1:sol("R1 = R2 · (Iges − I1) / I1",x=>x.R2*(x.Iges-x.I1)/x.I1),R2:sol("R2 = I1 · R1 / (Iges − I1)",x=>x.I1*x.R1/(x.Iges-x.I1))});
addFormula("divider_i2","Widerstandsschaltungen","Stromteiler – Strom im zweiten Zweig","I2 = Iges · R1 / (R1 + R2)",{I2:V("Zweigstrom 2","A"),Iges:V("Gesamtstrom","A"),R1:V("Widerstand 1","Ω"),R2:V("Widerstand 2","Ω")},{
 I2:sol("I2 = Iges · R1 / (R1 + R2)",x=>x.Iges*x.R1/(x.R1+x.R2)),Iges:sol("Iges = I2 · (R1 + R2) / R1",x=>x.I2*(x.R1+x.R2)/x.R1),R1:sol("R1 = I2 · R2 / (Iges − I2)",x=>x.I2*x.R2/(x.Iges-x.I2)),R2:sol("R2 = R1 · (Iges − I2) / I2",x=>x.R1*(x.Iges-x.I2)/x.I2)});
addFormula("charge_e","Gleichstrom","Elektrische Ladung aus Elektronenzahl","Q = n · e",{Q:V("Ladung","C"),n:V("Anzahl Elektronen",""),e:V("Elementarladung","C")},{
 Q:sol("Q = n · e",x=>x.n*x.e),n:sol("n = Q / e",x=>x.Q/x.e),e:sol("e = Q / n",x=>x.Q/x.n)});

// 2. Lehrjahr – Leitungen, Schutz, Wechselstrom und Magnetismus
addFormula("drop_single","Leitungen","Spannungsfall Gleichstrom / Einphase","ΔU = 2 · l · I · cos(φ) / (κ · A)",{ΔU:V("Spannungsfall","V"),l:V("Leitungslänge","m"),I:V("Strom","A"),c:V("cos(φ)",""),κ:V("Leitfähigkeit","m/(Ω·mm²)"),A:V("Querschnitt","mm²")},{
 ΔU:sol("ΔU = 2 · l · I · c / (κ · A)",x=>2*x.l*x.I*x.c/(x.κ*x.A)),l:sol("l = ΔU · κ · A / (2 · I · c)",x=>x.ΔU*x.κ*x.A/(2*x.I*x.c)),I:sol("I = ΔU · κ · A / (2 · l · c)",x=>x.ΔU*x.κ*x.A/(2*x.l*x.c)),A:sol("A = 2 · l · I · c / (κ · ΔU)",x=>2*x.l*x.I*x.c/(x.κ*x.ΔU)),κ:sol("κ = 2 · l · I · c / (A · ΔU)",x=>2*x.l*x.I*x.c/(x.A*x.ΔU)),c:sol("c = ΔU · κ · A / (2 · l · I)",x=>x.ΔU*x.κ*x.A/(2*x.l*x.I))});
addFormula("drop_three","Leitungen","Spannungsfall Drehstrom","ΔU = √3 · l · I · cos(φ) / (κ · A)",{ΔU:V("Spannungsfall","V"),l:V("Leitungslänge","m"),I:V("Strom","A"),c:V("cos(φ)",""),κ:V("Leitfähigkeit","m/(Ω·mm²)"),A:V("Querschnitt","mm²")},{
 ΔU:sol("ΔU = √3 · l · I · c / (κ · A)",x=>Math.sqrt(3)*x.l*x.I*x.c/(x.κ*x.A)),l:sol("l = ΔU · κ · A / (√3 · I · c)",x=>x.ΔU*x.κ*x.A/(Math.sqrt(3)*x.I*x.c)),I:sol("I = ΔU · κ · A / (√3 · l · c)",x=>x.ΔU*x.κ*x.A/(Math.sqrt(3)*x.l*x.c)),A:sol("A = √3 · l · I · c / (κ · ΔU)",x=>Math.sqrt(3)*x.l*x.I*x.c/(x.κ*x.ΔU)),κ:sol("κ = √3 · l · I · c / (A · ΔU)",x=>Math.sqrt(3)*x.l*x.I*x.c/(x.A*x.ΔU))});
addFormula("drop_percent","Leitungen","Spannungsfall in Prozent","Δu = (ΔU / U) · 100 %",{Δu:V("Spannungsfall","%"),ΔU:V("Spannungsfall absolut","V"),U:V("Nennspannung","V")},{Δu:sol("Δu = ΔU / U · 100",x=>x.ΔU/x.U*100),ΔU:sol("ΔU = Δu · U / 100",x=>x.Δu*x.U/100),U:sol("U = ΔU · 100 / Δu",x=>x.ΔU*100/x.Δu)});
addFormula("area_drop_dc","Leitungen","Leiterquerschnitt aus Spannungsfall (DC)","A = 2 · l · I / (κ · ΔU)",{A:V("Querschnitt","mm²"),l:V("Leitungslänge","m"),I:V("Strom","A"),κ:V("Leitfähigkeit","m/(Ω·mm²)"),ΔU:V("Spannungsfall","V")},{A:sol("A = 2 · l · I / (κ · ΔU)",x=>2*x.l*x.I/(x.κ*x.ΔU)),l:sol("l = A · κ · ΔU / (2 · I)",x=>x.A*x.κ*x.ΔU/(2*x.I)),I:sol("I = A · κ · ΔU / (2 · l)",x=>x.A*x.κ*x.ΔU/(2*x.l)),κ:sol("κ = 2 · l · I / (A · ΔU)",x=>2*x.l*x.I/(x.A*x.ΔU)),ΔU:sol("ΔU = 2 · l · I / (κ · A)",x=>2*x.l*x.I/(x.κ*x.A))});
addFormula("conductor_kappa","Leitungen","Leiterwiderstand aus Leitfähigkeit","R = l / (κ · A)",{R:V("Widerstand","Ω"),l:V("Länge","m"),κ:V("Leitfähigkeit","m/(Ω·mm²)"),A:V("Querschnitt","mm²")},{R:sol("R = l / (κ · A)",x=>x.l/(x.κ*x.A)),l:sol("l = R · κ · A",x=>x.R*x.κ*x.A),κ:sol("κ = l / (R · A)",x=>x.l/(x.R*x.A)),A:sol("A = l / (κ · R)",x=>x.l/(x.κ*x.R))});
addFormula("short_circuit","Schutztechnik","Kurzschlussstrom – vereinfachte Berechnung","Ik = U / Z",{Ik:V("Kurzschlussstrom","A"),U:V("Spannung","V"),Z:V("Impedanz","Ω")},{Ik:sol("Ik = U / Z",x=>x.U/x.Z),U:sol("U = Ik · Z",x=>x.Ik*x.Z),Z:sol("Z = U / Ik",x=>x.U/x.Ik)});
addFormula("loop_z","Schutztechnik","Schleifenimpedanz","Zs = U0 / Ik",{Zs:V("Schleifenimpedanz","Ω"),U0:V("Spannung U0","V"),Ik:V("Kurzschlussstrom","A")},{Zs:sol("Zs = U0 / Ik",x=>x.U0/x.Ik),U0:sol("U0 = Zs · Ik",x=>x.Zs*x.Ik),Ik:sol("Ik = U0 / Zs",x=>x.U0/x.Zs)});
addFormula("rms_u","Wechselstrom","Effektivwert einer sinusförmigen Spannung","U = Û / √2",{U:V("Effektivspannung","V"),Um:V("Scheitelwert","V")},{U:sol("U = Û / √2",x=>x.Um/Math.sqrt(2)),Um:sol("Û = U · √2",x=>x.U*Math.sqrt(2))});
addFormula("peak_u","Wechselstrom","Scheitelwert einer sinusförmigen Spannung","Û = U · √2",{Um:V("Scheitelwert","V"),U:V("Effektivspannung","V")},{Um:sol("Û = U · √2",x=>x.U*Math.sqrt(2)),U:sol("U = Û / √2",x=>x.Um/Math.sqrt(2))});
addFormula("rms_i","Wechselstrom","Effektivwert eines sinusförmigen Stroms","I = Î / √2",{I:V("Effektivstrom","A"),Im:V("Scheitelwert","A")},{I:sol("I = Î / √2",x=>x.Im/Math.sqrt(2)),Im:sol("Î = I · √2",x=>x.I*Math.sqrt(2))});
addFormula("peak_i","Wechselstrom","Scheitelwert eines sinusförmigen Stroms","Î = I · √2",{Im:V("Scheitelwert","A"),I:V("Effektivstrom","A")},{Im:sol("Î = I · √2",x=>x.I*Math.sqrt(2)),I:sol("I = Î / √2",x=>x.Im/Math.sqrt(2))});
addFormula("phase","Wechselstrom","Phasenwinkel aus Zeitverschiebung","φ = 360° · Δt / T",{φ:V("Phasenwinkel","°"),dt:V("Zeitverschiebung","s"),T:V("Periodendauer","s")},{φ:sol("φ = 360° · Δt / T",x=>360*x.dt/x.T),dt:sol("Δt = φ · T / 360°",x=>x.φ*x.T/360),T:sol("T = 360° · Δt / φ",x=>360*x.dt/x.φ)});
addFormula("inductor_voltage","Magnetismus","Induktionsspannung an einer Spule","uL = −L · (ΔI / Δt)",{uL:V("Spannung","V"),L:V("Induktivität","H"),dI:V("Stromänderung","A"),dt:V("Zeitänderung","s")},{uL:sol("uL = −L · ΔI / Δt",x=>-x.L*x.dI/x.dt),L:sol("L = −uL · Δt / ΔI",x=>-x.uL*x.dt/x.dI),dI:sol("ΔI = −uL · Δt / L",x=>-x.uL*x.dt/x.L),dt:sol("Δt = −L · ΔI / uL",x=>-x.L*x.dI/x.uL)});
addFormula("flux_perp","Magnetismus","Magnetischer Fluss bei senkrechtem Feld","Φ = B · A",{Φ:V("Magnetischer Fluss","Wb"),B:V("Flussdichte","T"),A:V("Fläche","m²")},{Φ:sol("Φ = B · A",x=>x.B*x.A),B:sol("B = Φ / A",x=>x.Φ/x.A),A:sol("A = Φ / B",x=>x.Φ/x.B)});
addFormula("flux_angle","Magnetismus","Magnetischer Fluss bei schrägem Feld","Φ = B · A · cos(α)",{Φ:V("Magnetischer Fluss","Wb"),B:V("Flussdichte","T"),A:V("Fläche","m²"),α:V("Winkel","°")},{Φ:sol("Φ = B · A · cos(α)",x=>x.B*x.A*Math.cos(x.α*Math.PI/180)),B:sol("B = Φ / [A · cos(α)]",x=>x.Φ/(x.A*Math.cos(x.α*Math.PI/180))),A:sol("A = Φ / [B · cos(α)]",x=>x.Φ/(x.B*Math.cos(x.α*Math.PI/180)))});
addFormula("induction","Magnetismus","Elektromagnetische Induktion","Uind = −N · (ΔΦ / Δt)",{Uind:V("Induktionsspannung","V"),N:V("Windungszahl",""),dPhi:V("Flussänderung","Wb"),dt:V("Zeitänderung","s")},{Uind:sol("Uind = −N · ΔΦ / Δt",x=>-x.N*x.dPhi/x.dt),N:sol("N = −Uind · Δt / ΔΦ",x=>-x.Uind*x.dt/x.dPhi),dPhi:sol("ΔΦ = −Uind · Δt / N",x=>-x.Uind*x.dt/x.N),dt:sol("Δt = −N · ΔΦ / Uind",x=>-x.N*x.dPhi/x.Uind)});
addFormula("cap_energy","Kondensatoren","Gespeicherte Energie im Kondensator","WC = ½ · C · U²",{W:V("Energie","J"),C:V("Kapazität","F"),U:V("Spannung","V")},{W:sol("W = ½ · C · U²",x=>.5*x.C*x.U*x.U),C:sol("C = 2 · W / U²",x=>2*x.W/(x.U*x.U)),U:sol("U = √(2 · W / C)",x=>Math.sqrt(2*x.W/x.C))});
addFormula("coil_energy","Spulen","Gespeicherte Energie in der Spule","WL = ½ · L · I²",{W:V("Energie","J"),L:V("Induktivität","H"),I:V("Strom","A")},{W:sol("W = ½ · L · I²",x=>.5*x.L*x.I*x.I),L:sol("L = 2 · W / I²",x=>2*x.W/(x.I*x.I)),I:sol("I = √(2 · W / L)",x=>Math.sqrt(2*x.W/x.L))});
addFormula("cap_parallel","Kondensatoren","Gesamtkapazität bei Parallelschaltung","Cges = C1 + C2 + C3",{Cges:V("Gesamtkapazität","F"),C1:V("Kapazität 1","F"),C2:V("Kapazität 2","F"),C3:V("Kapazität 3","F")},{Cges:sol("Cges = C1 + C2 + C3",x=>x.C1+x.C2+x.C3),C1:sol("C1 = Cges − C2 − C3",x=>x.Cges-x.C2-x.C3),C2:sol("C2 = Cges − C1 − C3",x=>x.Cges-x.C1-x.C3),C3:sol("C3 = Cges − C1 − C2",x=>x.Cges-x.C1-x.C2)});
addFormula("cap_series","Kondensatoren","Gesamtkapazität bei Reihenschaltung","1/Cges = 1/C1 + 1/C2 + 1/C3",{Cges:V("Gesamtkapazität","F"),C1:V("Kapazität 1","F"),C2:V("Kapazität 2","F"),C3:V("Kapazität 3","F")},{Cges:sol("Cges = 1 / (1/C1 + 1/C2 + 1/C3)",x=>1/(1/x.C1+1/x.C2+1/x.C3))});

// 3. Lehrjahr – Wechselstrom, Drehstrom und Maschinen
addFormula("ic","Wechselstrom","Strom durch einen Kondensator","IC = U / XC",{I:V("Kondensatorstrom","A"),U:V("Spannung","V"),X:V("Kapazitiver Blindwiderstand","Ω")},{I:sol("IC = U / XC",x=>x.U/x.X),U:sol("U = IC · XC",x=>x.I*x.X),X:sol("XC = U / IC",x=>x.U/x.I)});
addFormula("il","Wechselstrom","Strom durch eine Spule","IL = U / XL",{I:V("Spulenstrom","A"),U:V("Spannung","V"),X:V("Induktiver Blindwiderstand","Ω")},{I:sol("IL = U / XL",x=>x.U/x.X),U:sol("U = IL · XL",x=>x.I*x.X),X:sol("XL = U / IL",x=>x.U/x.I)});
addFormula("impedance","Wechselstrom","Impedanz einer RLC-Reihenschaltung","Z = √[R² + (XL − XC)²]",{Z:V("Impedanz","Ω"),R:V("Widerstand","Ω"),XL:V("Induktiver Blindwiderstand","Ω"),XC:V("Kapazitiver Blindwiderstand","Ω")},{Z:sol("Z = √[R² + (XL − XC)²]",x=>Math.sqrt(x.R*x.R+(x.XL-x.XC)**2)),R:sol("R = √[Z² − (XL − XC)²]",x=>Math.sqrt(x.Z*x.Z-(x.XL-x.XC)**2))});
addFormula("current_z","Wechselstrom","Strom aus Spannung und Impedanz","I = U / Z",{I:V("Strom","A"),U:V("Spannung","V"),Z:V("Impedanz","Ω")},{I:sol("I = U / Z",x=>x.U/x.Z),U:sol("U = I · Z",x=>x.I*x.Z),Z:sol("Z = U / I",x=>x.U/x.I)});
addFormula("cos_rz","Wechselstrom","Leistungsfaktor einer RLC-Reihenschaltung","cos(φ) = R / Z",{c:V("cos(φ)",""),R:V("Widerstand","Ω"),Z:V("Impedanz","Ω")},{c:sol("cos(φ) = R / Z",x=>x.R/x.Z),R:sol("R = cos(φ) · Z",x=>x.c*x.Z),Z:sol("Z = R / cos(φ)",x=>x.R/x.c)});
addFormula("tan_phi","Wechselstrom","Phasenwinkel einer RLC-Reihenschaltung","tan(φ) = (XL − XC) / R",{t:V("tan(φ)",""),XL:V("Induktiver Blindwiderstand","Ω"),XC:V("Kapazitiver Blindwiderstand","Ω"),R:V("Widerstand","Ω")},{t:sol("tan(φ) = (XL − XC) / R",x=>(x.XL-x.XC)/x.R),XL:sol("XL = R · tan(φ) + XC",x=>x.R*x.t+x.XC),XC:sol("XC = XL − R · tan(φ)",x=>x.XL-x.R*x.t),R:sol("R = (XL − XC) / tan(φ)",x=>(x.XL-x.XC)/x.t)});
addFormula("resonance","Wechselstrom","Resonanzfrequenz eines Schwingkreises","f0 = 1 / (2 · π · √(L · C))",{f:V("Resonanzfrequenz","Hz"),L:V("Induktivität","H"),C:V("Kapazität","F")},{f:sol("f0 = 1 / (2π√(LC))",x=>1/(2*Math.PI*Math.sqrt(x.L*x.C))),L:sol("L = 1 / [(2πf0)² · C]",x=>1/((2*Math.PI*x.f)**2*x.C)),C:sol("C = 1 / [(2πf0)² · L]",x=>1/((2*Math.PI*x.f)**2*x.L))});
addFormula("q_factor","Wechselstrom","Güte eines Schwingkreises","Qf = f0 / Δf",{Qf:V("Güte",""),f0:V("Resonanzfrequenz","Hz"),df:V("Bandbreite","Hz")},{Qf:sol("Qf = f0 / Δf",x=>x.f0/x.df),f0:sol("f0 = Qf · Δf",x=>x.Qf*x.df),df:sol("Δf = f0 / Qf",x=>x.f0/x.Qf)});
addFormula("ac_active","Wechselstrom","Wirkleistung bei Einphasenwechselstrom","P = U · I · cos(φ)",{P:V("Wirkleistung","W"),U:V("Spannung","V"),I:V("Strom","A"),c:V("cos(φ)","")},{P:sol("P = U · I · cos(φ)",x=>x.U*x.I*x.c),U:sol("U = P / [I · cos(φ)]",x=>x.P/(x.I*x.c)),I:sol("I = P / [U · cos(φ)]",x=>x.P/(x.U*x.c)),c:sol("cos(φ) = P / (U · I)",x=>x.P/(x.U*x.I))});
addFormula("ac_reactive","Wechselstrom","Blindleistung bei Einphasenwechselstrom","Q = U · I · sin(φ)",{Q:V("Blindleistung","var"),U:V("Spannung","V"),I:V("Strom","A"),s:V("sin(φ)","")},{Q:sol("Q = U · I · sin(φ)",x=>x.U*x.I*x.s),U:sol("U = Q / [I · sin(φ)]",x=>x.Q/(x.I*x.s)),I:sol("I = Q / [U · sin(φ)]",x=>x.Q/(x.U*x.s)),s:sol("sin(φ) = Q / (U · I)",x=>x.Q/(x.U*x.I))});
addFormula("ac_apparent","Wechselstrom","Scheinleistung bei Einphasenwechselstrom","S = U · I",{S:V("Scheinleistung","VA"),U:V("Spannung","V"),I:V("Strom","A")},{S:sol("S = U · I",x=>x.U*x.I),U:sol("U = S / I",x=>x.S/x.I),I:sol("I = S / U",x=>x.S/x.U)});
addFormula("cos_ps","Wechselstrom","Leistungsfaktor","cos(φ) = P / S",{c:V("cos(φ)",""),P:V("Wirkleistung","W"),S:V("Scheinleistung","VA")},{c:sol("cos(φ) = P / S",x=>x.P/x.S),P:sol("P = cos(φ) · S",x=>x.c*x.S),S:sol("S = P / cos(φ)",x=>x.P/x.c)});
addFormula("power_triangle","Wechselstrom","Leistungsdreieck – Scheinleistung","S² = P² + Q²",{S:V("Scheinleistung","VA"),P:V("Wirkleistung","W"),Q:V("Blindleistung","var")},{S:sol("S = √(P² + Q²)",x=>Math.sqrt(x.P*x.P+x.Q*x.Q)),P:sol("P = √(S² − Q²)",x=>Math.sqrt(x.S*x.S-x.Q*x.Q)),Q:sol("Q = √(S² − P²)",x=>Math.sqrt(x.S*x.S-x.P*x.P))});
addFormula("three_s","Drehstrom","Scheinleistung bei symmetrischem Drehstrom","S = √3 · U · I",{S:V("Scheinleistung","VA"),U:V("Leiterspannung","V"),I:V("Leiterstrom","A")},{S:sol("S = √3 · U · I",x=>Math.sqrt(3)*x.U*x.I),U:sol("U = S / (√3 · I)",x=>x.S/(Math.sqrt(3)*x.I)),I:sol("I = S / (√3 · U)",x=>x.S/(Math.sqrt(3)*x.U))});
addFormula("three_q","Drehstrom","Blindleistung bei symmetrischem Drehstrom","Q = √3 · U · I · sin(φ)",{Q:V("Blindleistung","var"),U:V("Leiterspannung","V"),I:V("Leiterstrom","A"),s:V("sin(φ)","")},{Q:sol("Q = √3 · U · I · sin(φ)",x=>Math.sqrt(3)*x.U*x.I*x.s),U:sol("U = Q / [√3 · I · sin(φ)]",x=>x.Q/(Math.sqrt(3)*x.I*x.s)),I:sol("I = Q / [√3 · U · sin(φ)]",x=>x.Q/(Math.sqrt(3)*x.U*x.s)),s:sol("sin(φ) = Q / (√3 · U · I)",x=>x.Q/(Math.sqrt(3)*x.U*x.I))});
addFormula("star_current","Drehstrom","Sternschaltung – Leiter- und Strangstrom","IL = IStr",{I:V("Leiterstrom","A"),IStr:V("Strangstrom","A")},{I:sol("IL = IStr",x=>x.IStr),IStr:sol("IStr = IL",x=>x.I)});
addFormula("delta_voltage","Drehstrom","Dreieckschaltung – Leiter- und Strangspannung","UL = UStr",{UL:V("Leiterspannung","V"),UStr:V("Strangspannung","V")},{UL:sol("UL = UStr",x=>x.UStr),UStr:sol("UStr = UL",x=>x.UL)});
addFormula("delta_current","Drehstrom","Dreieckschaltung – Leiter- und Strangstrom","IL = √3 · IStr",{IL:V("Leiterstrom","A"),IStr:V("Strangstrom","A")},{IL:sol("IL = √3 · IStr",x=>Math.sqrt(3)*x.IStr),IStr:sol("IStr = IL / √3",x=>x.IL/Math.sqrt(3))});
addFormula("transformer_u","Transformatoren","Spannungs- und Windungsverhältnis","U1 / U2 = N1 / N2",{U1:V("Primärspannung","V"),U2:V("Sekundärspannung","V"),N1:V("Primärwindungen",""),N2:V("Sekundärwindungen","")},{U1:sol("U1 = U2 · N1 / N2",x=>x.U2*x.N1/x.N2),U2:sol("U2 = U1 · N2 / N1",x=>x.U1*x.N2/x.N1),N1:sol("N1 = U1 · N2 / U2",x=>x.U1*x.N2/x.U2),N2:sol("N2 = U2 · N1 / U1",x=>x.U2*x.N1/x.U1)});
addFormula("transformer_i","Transformatoren","Stromverhältnis eines idealen Transformators","I1 / I2 = N2 / N1",{I1:V("Primärstrom","A"),I2:V("Sekundärstrom","A"),N1:V("Primärwindungen",""),N2:V("Sekundärwindungen","")},{I1:sol("I1 = I2 · N2 / N1",x=>x.I2*x.N2/x.N1),I2:sol("I2 = I1 · N1 / N2",x=>x.I1*x.N1/x.N2),N1:sol("N1 = I2 · N2 / I1",x=>x.I2*x.N2/x.I1),N2:sol("N2 = I1 · N1 / I2",x=>x.I1*x.N1/x.I2)});
addFormula("transformer_u2","Transformatoren","Sekundärspannung eines Transformators","U2 = U1 / ü",{U2:V("Sekundärspannung","V"),U1:V("Primärspannung","V"),ue:V("Übersetzungsverhältnis","")},{U2:sol("U2 = U1 / ü",x=>x.U1/x.ue),U1:sol("U1 = U2 · ü",x=>x.U2*x.ue),ue:sol("ü = U1 / U2",x=>x.U1/x.U2)});
addFormula("transformer_ratio","Transformatoren","Übersetzungsverhältnis","ü = N1 / N2",{ue:V("Übersetzungsverhältnis",""),N1:V("Primärwindungen",""),N2:V("Sekundärwindungen","")},{ue:sol("ü = N1 / N2",x=>x.N1/x.N2),N1:sol("N1 = ü · N2",x=>x.ue*x.N2),N2:sol("N2 = N1 / ü",x=>x.N1/x.ue)});
addFormula("transformer_eff","Transformatoren","Wirkungsgrad eines Transformators","η = P2 / P1",{η:V("Wirkungsgrad",""),P2:V("Abgabeleistung","W"),P1:V("Aufnahmeleistung","W")},{η:sol("η = P2 / P1",x=>x.P2/x.P1),P2:sol("P2 = η · P1",x=>x.η*x.P1),P1:sol("P1 = P2 / η",x=>x.P2/x.η)});
addFormula("uk","Transformatoren","Kurzschlussspannung in Prozent","uk = (Uk / UN) · 100 %",{uk:V("Kurzschlussspannung","%"),Uk:V("Kurzschlussspannung absolut","V"),UN:V("Nennspannung","V")},{uk:sol("uk = Uk / UN · 100",x=>x.Uk/x.UN*100),Uk:sol("Uk = uk · UN / 100",x=>x.uk*x.UN/100),UN:sol("UN = Uk · 100 / uk",x=>x.Uk*100/x.uk)});
addFormula("angular_speed","Motoren","Winkelgeschwindigkeit aus Drehzahl","ω = 2 · π · n / 60",{ω:V("Winkelgeschwindigkeit","rad/s"),n:V("Drehzahl","min⁻¹")},{ω:sol("ω = 2 · π · n / 60",x=>2*Math.PI*x.n/60),n:sol("n = ω · 60 / (2 · π)",x=>x.ω*60/(2*Math.PI))});
addFormula("mech_power","Motoren","Mechanische Leistung aus Drehmoment","P = M · ω",{P:V("Leistung","W"),M:V("Drehmoment","Nm"),ω:V("Winkelgeschwindigkeit","rad/s")},{P:sol("P = M · ω",x=>x.M*x.ω),M:sol("M = P / ω",x=>x.P/x.ω),ω:sol("ω = P / M",x=>x.P/x.M)});
addFormula("mech_power_n","Motoren","Mechanische Leistung aus Drehzahl und Drehmoment","P = (2 · π · n · M) / 60",{P:V("Leistung","W"),n:V("Drehzahl","min⁻¹"),M:V("Drehmoment","Nm")},{P:sol("P = 2 · π · n · M / 60",x=>2*Math.PI*x.n*x.M/60),n:sol("n = P · 60 / (2 · π · M)",x=>x.P*60/(2*Math.PI*x.M)),M:sol("M = P · 60 / (2 · π · n)",x=>x.P*60/(2*Math.PI*x.n))});
addFormula("mech_work","Motoren","Mechanische Dreh-Arbeit","W = M · φ",{W:V("Arbeit","J"),M:V("Drehmoment","Nm"),φ:V("Drehwinkel","rad")},{W:sol("W = M · φ",x=>x.M*x.φ),M:sol("M = W / φ",x=>x.W/x.φ),φ:sol("φ = W / M",x=>x.W/x.M)});
addFormula("circ_speed","Motoren","Umfangsgeschwindigkeit","v = π · d · n / 60",{v:V("Geschwindigkeit","m/s"),d:V("Durchmesser","m"),n:V("Drehzahl","min⁻¹")},{v:sol("v = π · d · n / 60",x=>Math.PI*x.d*x.n/60),d:sol("d = 60 · v / (π · n)",x=>60*x.v/(Math.PI*x.n)),n:sol("n = 60 · v / (π · d)",x=>60*x.v/(Math.PI*x.d))});
addFormula("gear_ratio","Motoren","Getriebeübersetzung","i = n1 / n2",{i:V("Übersetzung",""),n1:V("Antriebsdrehzahl","min⁻¹"),n2:V("Abtriebsdrehzahl","min⁻¹")},{i:sol("i = n1 / n2",x=>x.n1/x.n2),n1:sol("n1 = i · n2",x=>x.i*x.n2),n2:sol("n2 = n1 / i",x=>x.n1/x.i)});
addFormula("gear_torque","Motoren","Drehmoment am idealen Getriebeausgang","M2 = M1 · i",{M2:V("Abtriebsdrehmoment","Nm"),M1:V("Antriebsdrehmoment","Nm"),i:V("Übersetzung","")},{M2:sol("M2 = M1 · i",x=>x.M1*x.i),M1:sol("M1 = M2 / i",x=>x.M2/x.i),i:sol("i = M2 / M1",x=>x.M2/x.M1)});

// 4. Ergänzende Formeln – Elektronik, Pneumatik, Wärme und Magnetkreis
addFormula("led_resistor","Elektronik","Vorwiderstand einer LED","RV = (UB − UF) / IF",{RV:V("Vorwiderstand","Ω"),UB:V("Betriebsspannung","V"),UF:V("Flussspannung","V"),IF:V("LED-Strom","A")},{RV:sol("RV = (UB − UF) / IF",x=>(x.UB-x.UF)/x.IF),UB:sol("UB = RV · IF + UF",x=>x.RV*x.IF+x.UF),UF:sol("UF = UB − RV · IF",x=>x.UB-x.RV*x.IF),IF:sol("IF = (UB − UF) / RV",x=>(x.UB-x.UF)/x.RV)});
addFormula("led_power","Elektronik","Verlustleistung einer Diode","PV = UF · IF",{P:V("Leistung","W"),UF:V("Flussspannung","V"),IF:V("Strom","A")},{P:sol("PV = UF · IF",x=>x.UF*x.IF),UF:sol("UF = PV / IF",x=>x.P/x.IF),IF:sol("IF = PV / UF",x=>x.P/x.UF)});
addFormula("transistor_beta","Elektronik","Stromverstärkung eines Bipolartransistors","β = IC / IB",{β:V("Stromverstärkung",""),IC:V("Kollektorstrom","A"),IB:V("Basisstrom","A")},{β:sol("β = IC / IB",x=>x.IC/x.IB),IC:sol("IC = β · IB",x=>x.β*x.IB),IB:sol("IB = IC / β",x=>x.IC/x.β)});
addFormula("base_resistor","Elektronik","Basiswiderstand eines Bipolartransistors","RB = (USteuer − UBE) / IB",{RB:V("Basiswiderstand","Ω"),Us:V("Steuerspannung","V"),Ube:V("Basis-Emitter-Spannung","V"),IB:V("Basisstrom","A")},{RB:sol("RB = (USteuer − UBE) / IB",x=>(x.Us-x.Ube)/x.IB),Us:sol("USteuer = RB · IB + UBE",x=>x.RB*x.IB+x.Ube),Ube:sol("UBE = USteuer − RB · IB",x=>x.Us-x.RB*x.IB),IB:sol("IB = (USteuer − UBE) / RB",x=>(x.Us-x.Ube)/x.RB)});
addFormula("opamp_noninv","Elektronik","Nichtinvertierender Operationsverstärker","V = 1 + R2 / R1",{V:V("Verstärkung",""),R2:V("Rückkopplungswiderstand","Ω"),R1:V("Widerstand","Ω")},{V:sol("V = 1 + R2 / R1",x=>1+x.R2/x.R1),R2:sol("R2 = (V − 1) · R1",x=>(x.V-1)*x.R1),R1:sol("R1 = R2 / (V − 1)",x=>x.R2/(x.V-1))});
addFormula("opamp_inv","Elektronik","Invertierender Operationsverstärker","V = −R2 / R1",{V:V("Verstärkung",""),R2:V("Rückkopplungswiderstand","Ω"),R1:V("Eingangswiderstand","Ω")},{V:sol("V = −R2 / R1",x=>-x.R2/x.R1),R2:sol("R2 = −V · R1",x=>-x.V*x.R1),R1:sol("R1 = −R2 / V",x=>-x.R2/x.V)});
addFormula("circle_area","Pneumatik","Kreisfläche / Kolbenfläche","A = π · d² / 4",{A:V("Fläche","m²"),d:V("Durchmesser","m")},{A:sol("A = π · d² / 4",x=>Math.PI*x.d*x.d/4),d:sol("d = √(4 · A / π)",x=>Math.sqrt(4*x.A/Math.PI))});
addFormula("piston_force","Pneumatik","Kolbenkraft bei idealer Druckbeaufschlagung","F = p · π · d² / 4",{F:V("Kraft","N"),p:V("Druck","Pa"),d:V("Kolbendurchmesser","m")},{F:sol("F = p · π · d² / 4",x=>x.p*Math.PI*x.d*x.d/4),p:sol("p = 4 · F / (π · d²)",x=>4*x.F/(Math.PI*x.d*x.d)),d:sol("d = √(4 · F / (π · p))",x=>Math.sqrt(4*x.F/(Math.PI*x.p)) )});
addFormula("volume_flow","Pneumatik","Volumenstrom","Vpunkt = V / t",{Vdot:V("Volumenstrom","m³/s"),Vol:V("Volumen","m³"),t:V("Zeit","s")},{Vdot:sol("V̇ = V / t",x=>x.Vol/x.t),Vol:sol("V = V̇ · t",x=>x.Vdot*x.t),t:sol("t = V / V̇",x=>x.Vol/x.Vdot)});
addFormula("fluid_power","Pneumatik","Hydraulische / pneumatische Leistung","P = p · V̇",{P:V("Leistung","W"),p:V("Druck","Pa"),Vdot:V("Volumenstrom","m³/s")},{P:sol("P = p · V̇",x=>x.p*x.Vdot),p:sol("p = P / V̇",x=>x.P/x.Vdot),Vdot:sol("V̇ = P / p",x=>x.P/x.p)});
addFormula("flow_speed","Pneumatik","Strömungs- oder Kolbengeschwindigkeit","v = V̇ / A",{v:V("Geschwindigkeit","m/s"),Vdot:V("Volumenstrom","m³/s"),A:V("Querschnitt","m²")},{v:sol("v = V̇ / A",x=>x.Vdot/x.A),Vdot:sol("V̇ = v · A",x=>x.v*x.A),A:sol("A = V̇ / v",x=>x.Vdot/x.v)});
addFormula("heat_energy","Wärme","Wärmemenge bei Temperaturänderung","Q = m · c · ΔT",{Q:V("Wärmemenge","J"),m:V("Masse","kg"),c:V("Spezifische Wärmekapazität","J/(kg·K)"),dT:V("Temperaturänderung","K")},{Q:sol("Q = m · c · ΔT",x=>x.m*x.c*x.dT),m:sol("m = Q / (c · ΔT)",x=>x.Q/(x.c*x.dT)),c:sol("c = Q / (m · ΔT)",x=>x.Q/(x.m*x.dT)),dT:sol("ΔT = Q / (m · c)",x=>x.Q/(x.m*x.c))});
addFormula("joule_heat","Wärme","Joulesche Wärmeenergie","W = I² · R · t",{W:V("Energie","J"),I:V("Strom","A"),R:V("Widerstand","Ω"),t:V("Zeit","s")},{W:sol("W = I² · R · t",x=>x.I*x.I*x.R*x.t),I:sol("I = √[W / (R · t)]",x=>Math.sqrt(x.W/(x.R*x.t))),R:sol("R = W / (I² · t)",x=>x.W/(x.I*x.I*x.t)),t:sol("t = W / (I² · R)",x=>x.W/(x.I*x.I*x.R))});
addFormula("heat_power","Wärme","Wärmeleistung","P = Q / t",{P:V("Wärmeleistung","W"),Q:V("Wärmemenge","J"),t:V("Zeit","s")},{P:sol("P = Q / t",x=>x.Q/x.t),Q:sol("Q = P · t",x=>x.P*x.t),t:sol("t = Q / P",x=>x.Q/x.P)});
addFormula("thermal_expansion","Wärme","Längenänderung durch Wärmeausdehnung","Δl = α · l0 · ΔT",{dl:V("Längenänderung","m"),α:V("Ausdehnungskoeffizient","1/K"),l0:V("Ausgangslänge","m"),dT:V("Temperaturänderung","K")},{dl:sol("Δl = α · l0 · ΔT",x=>x.α*x.l0*x.dT),α:sol("α = Δl / (l0 · ΔT)",x=>x.dl/(x.l0*x.dT)),l0:sol("l0 = Δl / (α · ΔT)",x=>x.dl/(x.α*x.dT)),dT:sol("ΔT = Δl / (α · l0)",x=>x.dl/(x.α*x.l0))});
addFormula("kelvin","Wärme","Celsius in Kelvin umrechnen","T = ϑ + 273,15",{T:V("Absolute Temperatur","K"),theta:V("Temperatur","°C")},{T:sol("T = ϑ + 273,15",x=>x.theta+273.15),theta:sol("ϑ = T − 273,15",x=>x.T-273.15)});
addFormula("magnetomotive","Magnetismus","Magnetische Durchflutung","Θ = N · I",{Theta:V("Durchflutung","A"),N:V("Windungszahl",""),I:V("Strom","A")},{Theta:sol("Θ = N · I",x=>x.N*x.I),N:sol("N = Θ / I",x=>x.Theta/x.I),I:sol("I = Θ / N",x=>x.Theta/x.N)});
addFormula("magnetic_resistance","Magnetismus","Magnetischer Widerstand","Rm = l / (μ · A)",{Rm:V("Magnetischer Widerstand","1/H"),l:V("Magnetische Länge","m"),μ:V("Permeabilität","H/m"),A:V("Querschnitt","m²")},{Rm:sol("Rm = l / (μ · A)",x=>x.l/(x.μ*x.A)),l:sol("l = Rm · μ · A",x=>x.Rm*x.μ*x.A),μ:sol("μ = l / (Rm · A)",x=>x.l/(x.Rm*x.A)),A:sol("A = l / (Rm · μ)",x=>x.l/(x.Rm*x.μ))});
addFormula("coulomb","Elektrische Felder","Coulombsches Gesetz","F = k · (Q1 · Q2) / r²",{F:V("Kraft","N"),k:V("Coulomb-Konstante","N·m²/C²"),Q1:V("Ladung 1","C"),Q2:V("Ladung 2","C"),r:V("Abstand","m")},{F:sol("F = k · Q1 · Q2 / r²",x=>x.k*x.Q1*x.Q2/(x.r*x.r)),k:sol("k = F · r² / (Q1 · Q2)",x=>x.F*x.r*x.r/(x.Q1*x.Q2)),Q1:sol("Q1 = F · r² / (k · Q2)",x=>x.F*x.r*x.r/(x.k*x.Q2)),Q2:sol("Q2 = F · r² / (k · Q1)",x=>x.F*x.r*x.r/(x.k*x.Q1)),r:sol("r = √[k · Q1 · Q2 / F]",x=>Math.sqrt(x.k*x.Q1*x.Q2/x.F))});


// Zusätzliche Beziehungen aus der Formelsammlung, die keine reine Grundformel sind.
addFormula("kirchhoff_node","Gleichstrom","Kirchhoffsche Knotenregel","Σ Iein = Σ Iaus",{
 Iein1:V("Zufließender Strom 1","A"),Iein2:V("Zufließender Strom 2","A"),
 Iaus1:V("Abfließender Strom 1","A"),Iaus2:V("Abfließender Strom 2","A")
},{
 Iein1:sol("Iein1 = Iaus1 + Iaus2 − Iein2",x=>x.Iaus1+x.Iaus2-x.Iein2),
 Iein2:sol("Iein2 = Iaus1 + Iaus2 − Iein1",x=>x.Iaus1+x.Iaus2-x.Iein1),
 Iaus1:sol("Iaus1 = Iein1 + Iein2 − Iaus2",x=>x.Iein1+x.Iein2-x.Iaus2),
 Iaus2:sol("Iaus2 = Iein1 + Iein2 − Iaus1",x=>x.Iein1+x.Iein2-x.Iaus1)
});
addFormula("kirchhoff_mesh","Gleichstrom","Kirchhoffsche Maschenregel","Σ U = 0",{
 U1:V("Spannung 1 (mit Vorzeichen)","V"),U2:V("Spannung 2 (mit Vorzeichen)","V"),U3:V("Spannung 3 (mit Vorzeichen)","V")
},{
 U1:sol("U1 = −U2 − U3",x=>-x.U2-x.U3),U2:sol("U2 = −U1 − U3",x=>-x.U1-x.U3),U3:sol("U3 = −U1 − U2",x=>-x.U1-x.U2)
});
addFormula("sine_voltage","Wechselstrom","Momentanwert einer sinusförmigen Spannung","u(t) = Û · sin(ω · t)",{
 u:V("Momentanspannung","V"),Um:V("Scheitelwert","V"),ω:V("Kreisfrequenz","rad/s"),t:V("Zeit","s")
},{u:sol("u(t) = Û · sin(ω · t)",x=>x.Um*Math.sin(x.ω*x.t))});
addFormula("sine_current","Wechselstrom","Momentanwert eines sinusförmigen Stroms","i(t) = Î · sin(ω · t + φ)",{
 i:V("Momentanstrom","A"),Im:V("Strom-Scheitelwert","A"),ω:V("Kreisfrequenz","rad/s"),t:V("Zeit","s"),φ:V("Phasenwinkel","rad")
},{i:sol("i(t) = Î · sin(ω · t + φ)",x=>x.Im*Math.sin(x.ω*x.t+x.φ))});

const $=id=>document.getElementById(id);let current=null,target=null;
const cats=["Alle Themen",...new Set(F.map(x=>x.cat))];$("category").innerHTML=cats.map(x=>`<option>${x}</option>`).join("");
function list(){let q=$("search").value.toLowerCase(),c=$("category").value;let a=F.filter(x=>(c==="Alle Themen"||x.cat===c)&&(`${x.name} ${x.eq}`).toLowerCase().includes(q));$("formula").innerHTML=a.map(x=>`<option value="${x.id}">${x.name}</option>`).join("");current=a[0]||null;if(current)draw()}
function draw(){if(!current.s[target]) target=Object.keys(current.s)[0];$("eq").textContent=current.eq;$("name").textContent=current.name;$("targets").innerHTML=Object.keys(current.s).map(k=>`<button class="target ${k===target?"active":""}" data-k="${k}"><b>${k}</b><small>${current.v[k][0]}</small></button>`).join("");document.querySelectorAll(".target").forEach(b=>b.onclick=()=>{target=b.dataset.k;draw()});inputs();$("result").hidden=true;renderLexicon();}
function inputs(){let keys=Object.keys(current.v).filter(k=>k!==target);$("inputs").innerHTML=keys.map(k=>`<div class="field"><label>${current.v[k][0]} (${k})</label><input id="v_${k}" type="text" inputmode="decimal" placeholder="z. B. 200 ${current.v[k][1]||""}"><small>${current.v[k][1]||"Einheitenlos"} · Einheit darf mit eingegeben werden</small></div>`).join("")}
$("search").oninput=list;$("category").onchange=list;$("formula").onchange=()=>{current=F.find(x=>x.id===$("formula").value);draw()};
function smartNumber(n){
 if(!Number.isFinite(n)) return String(n);
 if(n===0) return "0";
 return new Intl.NumberFormat("de-DE",{maximumSignificantDigits:4}).format(n);
}
const unitScales={
 A:[["TA",1e12],["GA",1e9],["MA",1e6],["kA",1e3],["A",1],["mA",1e-3],["µA",1e-6],["nA",1e-9],["pA",1e-12]],
 V:[["TV",1e12],["GV",1e9],["MV",1e6],["kV",1e3],["V",1],["mV",1e-3],["µV",1e-6],["nV",1e-9],["pV",1e-12]],
 Ω:[["TΩ",1e12],["GΩ",1e9],["MΩ",1e6],["kΩ",1e3],["Ω",1],["mΩ",1e-3],["µΩ",1e-6],["nΩ",1e-9],["pΩ",1e-12]],
 F:[["TF",1e12],["GF",1e9],["MF",1e6],["kF",1e3],["F",1],["mF",1e-3],["µF",1e-6],["nF",1e-9],["pF",1e-12]],
 Hz:[["THz",1e12],["GHz",1e9],["MHz",1e6],["kHz",1e3],["Hz",1],["mHz",1e-3],["µHz",1e-6],["nHz",1e-9],["pHz",1e-12]],
 W:[["TW",1e12],["GW",1e9],["MW",1e6],["kW",1e3],["W",1],["mW",1e-3],["µW",1e-6],["nW",1e-9],["pW",1e-12]],
 J:[["TJ",1e12],["GJ",1e9],["MJ",1e6],["kJ",1e3],["J",1],["mJ",1e-3],["µJ",1e-6],["nJ",1e-9],["pJ",1e-12]],
 s:[["Ts",1e12],["Gs",1e9],["Ms",1e6],["ks",1e3],["s",1],["ms",1e-3],["µs",1e-6],["ns",1e-9],["ps",1e-12],["h",3600],["min",60]],
 H:[["TH",1e12],["GH",1e9],["MH",1e6],["kH",1e3],["H",1],["mH",1e-3],["µH",1e-6],["nH",1e-9],["pH",1e-12]],
 C:[["TC",1e12],["GC",1e9],["MC",1e6],["kC",1e3],["C",1],["mC",1e-3],["µC",1e-6],["nC",1e-9],["pC",1e-12]],
 S:[["TS",1e12],["GS",1e9],["MS",1e6],["kS",1e3],["S",1],["mS",1e-3],["µS",1e-6],["nS",1e-9],["pS",1e-12]],
 m:[["km",1e3],["m",1],["cm",1e-2],["mm",1e-3]],
 Pa:[["MPa",1e6],["bar",1e5],["kPa",1e3],["Pa",1]],
 "m/s":[["km/h",1/3.6],["m/s",1]]
};
function convertedValue(value,unit){
 const scales=unitScales[unit];
 if(!scales || value===0) return "";
 // Select the prefix that makes the displayed number fall roughly between 1 and 999.
 let best=scales.find(([u,f])=>Math.abs(value/f)>=1 && Math.abs(value/f)<1000);
 if(!best) best=scales.reduce((a,b)=>Math.abs(value/b[1])<Math.abs(value/a[1])?b:a);
 if(best[0]===unit) {
   const alternate=scales.find(([u,f])=>u!==unit && Math.abs(value/f)>=1 && Math.abs(value/f)<1000);
   if(alternate) best=alternate;
   else return "";
 }
 return `≈ ${smartNumber(value/best[1])} ${best[0]}`;
}
function renderAnswer(value,unit){
 const primary=`${smartNumber(value)} ${unit||""}`.trim();
 const secondary=convertedValue(value,unit);
 return `${target} = ${primary}${secondary?`  ·  ${secondary}`:""}`;
}

// Eingaben mit SI-Präfixen und Einheiten (z. B. "200 mA", "2,2 kΩ")
// SI-Präfixe von Pico bis Tera. Groß-/Kleinschreibung ist wichtig:
// m = milli, M = Mega; µ und u werden beide als Mikro akzeptiert.
const siPrefixes={
 p:1e-12, n:1e-9, "µ":1e-6, u:1e-6, m:1e-3,
 c:1e-2, d:1e-1, da:1e1, h:1e2, k:1e3,
 M:1e6, G:1e9, T:1e12
};
const wordPrefixes={
 pico:1e-12, piko:1e-12, nano:1e-9,
 mikro:1e-6, micro:1e-6, milli:1e-3,
 centi:1e-2, zenti:1e-2, dez:1e-1, deci:1e-1,
 deka:1e1, hekto:1e2, hecto:1e2,
 kilo:1e3, mega:1e6, giga:1e9, tera:1e12
};
const unitAliases={
 "A":["A","a","Ampere","ampere"],
 "V":["V","v","Volt","volt","Volts","volts"],
 "Ω":["Ω","Ohm","ohm","Ohms","ohms","Ohm(s)"],
 "F":["F","Farad","farad"],
 "Hz":["Hz","hz","Hertz","hertz"],
 "W":["W","w","Watt","watt","Watts","watts"],
 "J":["J","Joule","joule"],
 "s":["s","Sekunde","sekunde","Sekunden","sekunden"],
 "H":["H","Henry","henry"],
 "C":["C","Coulomb","coulomb"],
 "S":["S","Siemens","siemens"],
 "m":["m","Meter","meter"],
 "Pa":["Pa","pa","Pascal","pascal"]
};
function parseInput(raw,unit){
 let text=String(raw).trim().replace(/\s/g,"").replace(",",".");
 const match=text.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)(.*)$/i);
 if(!match) return NaN;
 const n=Number(match[1]), suffix=match[2];
 if(!Number.isFinite(n)) return NaN;
 if(!suffix) return n;
 const aliases=unitAliases[unit]||[unit];
 // Direkte Einheit ohne Präfix (z. B. V, Ohm, Ω).
 if(aliases.includes(suffix)) return n;
 // Einheiten mit ausgeschriebenem Präfix (z. B. nanovolt, milliohm).
 const lower=suffix.toLocaleLowerCase("de-DE");
 for(const [word,factor] of Object.entries(wordPrefixes)){
  if(lower.startsWith(word)){
   const rest=lower.slice(word.length);
   if(aliases.some(a=>a.toLocaleLowerCase("de-DE")===rest)) return n*factor;
  }
 }
 // Symbolische Präfixe (z. B. nV, MV, mOhm, kΩ).
 // Erst längere Präfixe prüfen, damit "da" vor "d" erkannt wird.
 for(const prefix of Object.keys(siPrefixes).sort((a,b)=>b.length-a.length)){
  if(suffix.startsWith(prefix)){
   const rest=suffix.slice(prefix.length);
   if(aliases.includes(rest)) return n*siPrefixes[prefix];
  }
 }
 throw Error(`Einheit „${suffix}“ passt nicht zur erwarteten Einheit „${unit}“. Erlaubt sind z. B. m${unit}, k${unit}, M${unit}, n${unit} oder ausgeschriebene Einheiten wie Mill${unit === "Ω" ? "iohm" : "i"+(unit==="V"?"volt":unit==="A"?"ampere":unit)}.`);
}
function plausibilityWarnings(x){
 const warnings=[];
 const seen=new Set();
 const add=(msg)=>{if(!seen.has(msg)){warnings.push(msg);seen.add(msg)}};
 for(const [k,v] of Object.entries(x)){
  const unit=current.v[k][1]||"";
  const label=current.v[k][0]||k;
  const signed=/Δ|delta|momentan|vorzeichen|winkel|phase|ϑ|φ|α/i.test(label+" "+k);
  if(v<0 && !signed && ["A","V","Ω","F","Hz","W","J","s","H","C","m","Pa"].includes(unit))
   add(`${label}: Ein negativer Wert ist hier eher ungewöhnlich.`);
  if(v!==0 && Math.abs(v)>1e12) add(`${label}: Der Wert ist extrem groß – Einheit und Eingabe prüfen.`);
  if(v!==0 && Math.abs(v)<1e-15) add(`${label}: Der Wert ist extrem klein – eventuell fehlt ein SI-Präfix.`);
  // Grobe Lern-/Orientierungsgrenzen, keine normativen Grenzwerte.
  const a=Math.abs(v);
  if(unit==="V" && a>=100000) add(`${label}: ${smartNumber(v)} V ist eine außergewöhnlich hohe Spannung. Prüfe besonders das SI-Präfix (mV, kV, MV).`);
  else if(unit==="V" && a>=1000) add(`${label}: ${smartNumber(v)} V ist für viele übliche Übungs- und Niederspannungsaufgaben ungewöhnlich hoch. Eingabe und Einheit prüfen.`);
  if(unit==="A" && a>=10000) add(`${label}: ${smartNumber(v)} A ist ein außergewöhnlich hoher Stromwert. Prüfe die Einheit.`);
  if(unit==="Ω" && a>=1e9) add(`${label}: Der Widerstandswert ist sehr hoch. Prüfe, ob kΩ oder MΩ gemeint sind.`);
  if(unit==="Hz" && a>=1e9) add(`${label}: Die Frequenz ist außergewöhnlich hoch. Prüfe die Einheit.`);
  if(unit==="W" && a>=1e9) add(`${label}: Die Leistung ist außergewöhnlich hoch. Prüfe die Einheit.`);
 }
 return warnings;
}
const HISTORY_KEY="elektrocalc_history_v1";
function getHistory(){try{return JSON.parse(localStorage.getItem(HISTORY_KEY)||"[]")}catch{return []}}
function saveHistory(item){
 const h=[item,...getHistory()].slice(0,12);
 try{localStorage.setItem(HISTORY_KEY,JSON.stringify(h))}catch{}
 renderHistory();
}
function renderHistory(){
 const h=getHistory(),box=$("history");
 if(!box)return;
 box.innerHTML=h.length?h.map((item,i)=>`<button class="history-item" data-index="${i}" type="button"><strong>${item.formula}</strong><span>${item.result}</span><small>${item.date}</small></button>`).join(""):'<p class="muted">Noch keine Berechnungen gespeichert.</p>';
 box.querySelectorAll(".history-item").forEach(b=>b.onclick=()=>{
  const item=getHistory()[Number(b.dataset.index)];
  if(!item)return;
  $("search").value=item.formula;
  const found=F.find(f=>f.id===item.id);
  if(found){current=found;$("category").value="Alle Themen";$("formula").value=found.id;target=item.target;draw();$("result").hidden=false;$("answer").textContent=item.result;$("steps").innerHTML=`<li>Aus dem Verlauf geladen. Werte: ${item.inputs}</li>`;$("detailToggle").hidden=true;$("detailedSteps").hidden=true;}
 });
}
function renderLexicon(){
 if(!$("lexicon")||!current)return;
 const symbols=Object.entries(current.v).map(([k,v])=>`<li><strong>${k}</strong> – ${v[0]}${v[1]?` (${v[1]})`:""}</li>`).join("");
 const explain={
  ohm:"Das ohmsche Gesetz beschreibt den Zusammenhang zwischen Spannung, Strom und Widerstand. Bei gleichbleibendem Widerstand steigt der Strom proportional zur Spannung.",
  power:"Die elektrische Leistung gibt an, wie viel elektrische Energie pro Zeit umgesetzt wird. Bei Gleichstrom gilt P = U · I.",
  freq:"Frequenz und Periodendauer sind Kehrwerte: Eine kurze Periodendauer bedeutet eine hohe Frequenz.",
  cap:"Die Kapazität beschreibt, wie viel elektrische Ladung ein Kondensator pro Spannung speichern kann.",
  charge:"Die Ladungsmenge gibt an, wie viel elektrische Ladung transportiert wird. Bei konstantem Strom gilt Q = I · t. Die Einheit ist Coulomb (C).",
  conductance:"Der elektrische Leitwert ist der Kehrwert des Widerstands. Ein großer Leitwert bedeutet, dass Strom leichter fließen kann. Die Einheit ist Siemens (S).",
  conductance_ui:"Der Leitwert lässt sich auch aus Strom und Spannung berechnen: G = I / U. Die Einheit ist Siemens (S).",
  drop_single:"Der Spannungsfall beschreibt den Spannungsverlust entlang einer Leitung. Er hängt unter anderem von Leitungslänge, Strom, Leitfähigkeit und Querschnitt ab.",
  drop_three:"Diese Näherungsformel berechnet den Spannungsfall in einem symmetrischen Drehstromsystem.",
  series_r:"In einer Reihenschaltung addieren sich die einzelnen Widerstände.",
  parallel_r:"Bei parallel geschalteten Widerständen addieren sich die Leitwerte. Der Ersatzwiderstand ist deshalb kleiner als der kleinste Einzelwiderstand."
 };
 $("lexicon").innerHTML=`<h3>${current.name}</h3><p>${explain[current.id]||`Die Formel „${current.eq}“ gehört zum Themengebiet ${current.cat}. Sie stellt den mathematischen Zusammenhang der aufgeführten elektrischen bzw. technischen Größen dar. Wähle oben die gesuchte Größe aus, um die Formel passend umzustellen und zu berechnen.`}</p><p><strong>Formel:</strong> ${current.eq}</p><strong>Formelzeichen</strong><ul>${symbols}</ul><p class="muted">Hinweis: Achte darauf, dass alle Eingaben zur angegebenen Einheit passen. Bei komplexen Anlagen gelten zusätzlich die jeweiligen Randbedingungen und Normvorgaben.</p>`;
}
$("lexiconToggle").onclick=()=>{
 const open=$("lexicon").hidden;
 $("lexicon").hidden=!open;
 $("lexiconToggle").textContent=open?"Erklärung ausblenden":"Formel erklären";
 $("lexiconToggle").setAttribute("aria-expanded",String(open));
};
$("clearHistory").onclick=()=>{try{localStorage.removeItem(HISTORY_KEY)}catch{}renderHistory()};

$("go").onclick=()=>{
 if(!current)return;
 let x={};
 for(let k of Object.keys(current.v)){
  if(k===target)continue;
  let el=$("v_"+k),n;
  try{n=parseInput(el.value,current.v[k][1]||"")}catch(err){$("error").textContent=err.message;return;}
  if(!el.value.trim()||!Number.isFinite(n)){
   $("error").textContent=`Bitte einen gültigen Wert für ${current.v[k][0]} eingeben (z. B. 200 mA oder 0,2).`;
   return;
  }
  x[k]=n;
 }
 try{
  let rule=current.s[target],r=rule.f(x);
  if(!Number.isFinite(r))throw Error("Berechnung mit diesen Werten nicht möglich (z. B. Division durch null).");
  $("answer").textContent=renderAnswer(r,current.v[target][1]);
  const shortSteps=rule.w(x);
  $("steps").innerHTML=shortSteps.map(t=>`<li>${t}</li>`).join("");
  const given=Object.keys(x).map(k=>`<li><strong>${current.v[k][0]} (${k}):</strong> ${smartNumber(x[k])} ${current.v[k][1]||""}</li>`).join("");
  const detailed=[
   `<li><strong>1. Ausgangsformel:</strong><br>${current.eq}</li>`,
   `<li><strong>2. Gesuchte Größe:</strong><br>${current.v[target][0]} (${target})</li>`,
   `<li><strong>3. Umgestellte Formel:</strong><br>${rule.e||current.eq}</li>`,
   `<li><strong>4. Gegebene Werte:</strong><ul>${given}</ul></li>`,
   ...shortSteps.map((t,i)=>`<li><strong>${i===0?"5. Rechenansatz":"Rechenschritt"}:</strong><br>${t}</li>`)
  ];
  $("detailedSteps").innerHTML=detailed.join("");
  $("detailToggle").hidden=false;
  $("detailToggle").textContent="Ausführlichen Rechenweg anzeigen";
  $("detailToggle").setAttribute("aria-expanded","false");
  $("detailedSteps").hidden=true;
  $("result").hidden=false;
  const warnings=plausibilityWarnings(x);
  $("warnings").textContent=warnings.length?"Plausibilitätsprüfung: "+warnings.join(" "):"Plausibilitätsprüfung: keine auffälligen Eingabewerte erkannt.";
  const inputSummary=Object.keys(x).map(k=>`${k}=${smartNumber(x[k])} ${current.v[k][1]||""}`).join(", ");
  saveHistory({id:current.id,formula:current.name,target,result:$("answer").textContent,inputs:inputSummary,date:new Date().toLocaleString("de-DE")});
  $("error").textContent="";
  $("result").scrollIntoView({behavior:"smooth"});
 }catch(e){$("error").textContent=e.message}
};
$("detailToggle").onclick=()=>{
 const open=$("detailedSteps").hidden;
 $("detailedSteps").hidden=!open;
 $("detailToggle").textContent=open?"Ausführlichen Rechenweg ausblenden":"Ausführlichen Rechenweg anzeigen";
 $("detailToggle").setAttribute("aria-expanded",String(open));
};
list();renderHistory();
