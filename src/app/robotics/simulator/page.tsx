// This page renders as a standalone HTML document served inside an iframe
// from /robotics — it contains the full electronics lab simulator

export default function SimulatorPage() {
  const html = getSimulatorHTML()
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Electronics Lab — Giant Tech Academy</title>
      </head>
      <body
        style={{ margin: 0, padding: 0, background: '#F7F9FC', fontFamily: 'system-ui, sans-serif' }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </html>
  )
}

function getSimulatorHTML(): string {
  return `
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-size:13px;color:#1C2A40;background:#F7F9FC}
.shell{display:grid;grid-template-columns:220px 1fr 268px;height:100vh;border:0.5px solid #e2e8f0;overflow:hidden}
.col{background:#fff;display:flex;flex-direction:column;overflow:hidden}
.col+.col{border-left:0.5px solid #e2e8f0}
.ch{padding:8px 11px;border-bottom:0.5px solid #e2e8f0;flex-shrink:0;display:flex;align-items:center;gap:6px}
.ch h3{font-size:11px;font-weight:500;color:#64748b;flex:1}
.cbody{flex:1;overflow-y:auto;padding:7px}
.tabs{display:flex;gap:3px;padding:5px 7px;border-bottom:0.5px solid #e2e8f0;flex-shrink:0;flex-wrap:wrap}
.tab{padding:3px 8px;border-radius:16px;font-size:10px;font-weight:500;cursor:pointer;border:0.5px solid #e2e8f0;background:transparent;color:#64748b;transition:all .12s}
.tab.on{background:#1A6BF0;color:#fff;border-color:#1A6BF0}
.clb{font-size:9px;font-weight:500;color:#94a3b8;text-transform:uppercase;letter-spacing:.5px;padding:5px 3px 2px;margin-top:4px}
.ci{display:flex;align-items:center;gap:6px;padding:5px 7px;border-radius:8px;border:0.5px solid #e2e8f0;margin-bottom:3px;cursor:grab;user-select:none;background:#fff;transition:all .12s}
.ci:hover{border-color:#1A6BF0;background:#E8F0FE}
.ci.dg{opacity:.3}
.cico{width:26px;height:26px;border-radius:5px;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:13px}
.cn{font-size:10px;font-weight:500;line-height:1.2}
.cd{font-size:9px;color:#94a3b8}
.tb{display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:0.5px solid #e2e8f0;flex-shrink:0;background:#fff;flex-wrap:wrap}
.btn{padding:3px 9px;border-radius:8px;font-size:10px;font-weight:500;cursor:pointer;border:0.5px solid #e2e8f0;background:transparent;color:#64748b;transition:all .12s;white-space:nowrap}
.btn:hover{background:#f8fafc;color:#1C2A40}
.btn.a{background:#E8F0FE;color:#0C447C;border-color:#1A6BF0}
.btn.r{color:#991B1B;border-color:#EF4444}.btn.r:hover{background:#FEE2E2}
.btn.g{background:#00C48C;color:#fff;border-color:#00C48C}
.mt{font-size:9px;padding:2px 6px;border-radius:8px;font-weight:500;margin-left:auto}
.mw{background:#E8F0FE;color:#0C447C}.ms{background:#f8fafc;color:#64748b}
.ca{flex:1;background:#F7F9FC;position:relative;overflow:hidden}
.ca svg{width:100%;height:100%}
.wire{stroke-width:1.8;fill:none;cursor:pointer}.wire:hover{stroke:#EF4444 !important}
.wp{stroke:#1A6BF0;stroke-width:1.2;fill:none;stroke-dasharray:5,4;opacity:.6;pointer-events:none}
.pg{cursor:crosshair}.pg circle{transition:r .1s}.pg:hover circle{r:7}
.cg{cursor:move}.cg.sel rect.b{stroke:#1A6BF0 !important;stroke-width:2 !important}
.vb{padding:7px 9px;border-top:0.5px solid #e2e8f0;flex-shrink:0}
.vm{font-size:10px;padding:3px 7px;border-radius:8px;margin-bottom:3px}
.vok{background:#E6FAF4;color:#047857}.vw{background:#FEF3C7;color:#92400E}
.ve{background:#FEE2E2;color:#991B1B}.vi{background:#E8F0FE;color:#0C447C}
.rb{width:100%;padding:6px;border-radius:8px;background:#00C48C;color:#fff;border:none;font-size:11px;font-weight:500;cursor:pointer;margin-top:4px}
.rb:hover{background:#059669}.rb:disabled{opacity:.45;cursor:not-allowed}
.sout{font-family:monospace;font-size:9px;line-height:1.8;padding:6px 8px;background:#F7F9FC;border-radius:8px;margin-top:4px;max-height:80px;overflow-y:auto;display:none}
.sl-ok{color:#047857}.sl-err{color:#991B1B}.sl-inf{color:#0C447C}.sl-w{color:#92400E}
.pc{border:0.5px solid #e2e8f0;border-radius:8px;margin-bottom:5px;overflow:hidden}
.ph{display:flex;align-items:center;gap:7px;padding:6px 8px;cursor:pointer;background:#F7F9FC}
.pi{width:24px;height:24px;border-radius:5px;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0}
.pn{font-size:11px;font-weight:500;flex:1}
.pd{font-size:9px;padding:2px 5px;border-radius:6px;font-weight:500}
.ez{background:#E6FAF4;color:#047857}.md{background:#FEF3C7;color:#92400E}.hd{background:#FEE2E2;color:#991B1B}
.pb{padding:8px;border-top:0.5px solid #e2e8f0;display:none;font-size:10px;color:#64748b;line-height:1.6}
.pb.op{display:block}
.pb ol{padding-left:13px;margin:5px 0}.pb li{margin-bottom:2px}
.cblock{font-family:monospace;font-size:9.5px;background:#F7F9FC;border:0.5px solid #e2e8f0;border-radius:8px;padding:7px;margin:4px 0;line-height:1.7;white-space:pre;overflow-x:auto}
.kw{color:#8B5CF6}.fn{color:#0C447C}.st{color:#047857}.nm{color:#B45309}.cm{color:#94a3b8;font-style:italic}
.lb{padding:3px 7px;border-radius:8px;font-size:9px;border:0.5px solid #1A6BF0;color:#1A6BF0;background:#E8F0FE;cursor:pointer}
.lb:hover{background:#1A6BF0;color:#fff}
.pr{display:flex;justify-content:space-between;align-items:center;padding:3px 0;border-bottom:0.5px solid #e2e8f0;font-size:10px}
.pr:last-child{border:none}.pl{color:#64748b}.pv{font-weight:500}
.dt{width:6px;height:6px;border-radius:50%;display:inline-block;margin-right:2px}
.dok{background:#00C48C}.dw{background:#F59E0B}.de{background:#EF4444}
</style>

<div class="shell">
<div class="col">
  <div class="ch"><h3>Components (95+)</h3><span style="font-size:9px;background:#E8F0FE;color:#0C447C;padding:1px 5px;border-radius:6px" id="cc">0 placed</span></div>
  <div class="tabs" id="ctabs">
    <button class="tab on" onclick="fcat('all',this)">All</button>
    <button class="tab" onclick="fcat('board',this)">Boards</button>
    <button class="tab" onclick="fcat('power',this)">Power</button>
    <button class="tab" onclick="fcat('brain',this)">Brain</button>
    <button class="tab" onclick="fcat('output',this)">Output</button>
    <button class="tab" onclick="fcat('display',this)">Display</button>
    <button class="tab" onclick="fcat('sensor',this)">Sensor</button>
    <button class="tab" onclick="fcat('passive',this)">Passive</button>
    <button class="tab" onclick="fcat('motor',this)">Motor</button>
    <button class="tab" onclick="fcat('ic',this)">IC/Driver</button>
    <button class="tab" onclick="fcat('comms',this)">Comms</button>
  </div>
  <div class="cbody" id="pal"></div>
</div>

<div class="col" style="flex:1;min-width:0">
  <div class="tb">
    <button class="btn" id="bs" onclick="sm('select')">Select</button>
    <button class="btn" id="bw" onclick="sm('wire')">Wire</button>
    <button class="btn r" onclick="ds()">Delete</button>
    <button class="btn" onclick="ca2()">Clear</button>
    <button class="btn" onclick="dupSel()">Dup</button>
    <button class="btn" onclick="rotSel()">Rotate</button>
    <button class="btn g" onclick="loadEx()">Example</button>
    <span class="mt ms" id="mtag">select</span>
  </div>
  <div class="ca" id="cw"><svg id="cv" xmlns="http://www.w3.org/2000/svg"></svg></div>
  <div class="vb">
    <div id="vmsgs"></div>
    <button class="rb" id="rb" onclick="runSim()" disabled>▶ Simulate circuit</button>
    <div class="sout" id="sout"></div>
  </div>
</div>

<div class="col">
  <div class="tabs" style="padding:5px 7px">
    <button class="tab on" onclick="sr('proj',this)">Projects</button>
    <button class="tab" onclick="sr('guide',this)">Guide</button>
    <button class="tab" onclick="sr('props',this)">Props</button>
    <button class="tab" onclick="sr('code',this)">Code</button>
  </div>
  <div id="r-proj" class="cbody" style="padding:6px"></div>
  <div id="r-guide" class="cbody" style="display:none;padding:6px"></div>
  <div id="r-props" class="cbody" style="display:none"><div id="po" style="padding:6px"><div style="text-align:center;padding:20px 0;color:#94a3b8;font-size:10px">Select a component</div></div></div>
  <div id="r-code" class="cbody" style="display:none;padding:6px">
    <div style="font-size:10px;font-weight:500;color:#64748b;margin-bottom:5px">Generated Arduino code</div>
    <div id="co"><div style="text-align:center;padding:16px 0;color:#94a3b8;font-size:10px">Build a circuit to generate code</div></div>
  </div>
</div>
</div>

<script>
// ── COMPONENT LIBRARY ──
const COMP=[
  {id:'breadboard',cat:'board',l:'Breadboard 830pt',i:'🟦',c:'#3B82F6',w:218,h:98,d:'Full-size prototyping board',p:[{id:'vcc',l:'+',x:.02,y:.1,t:'out'},{id:'gnd',l:'-',x:.98,y:.1,t:'out'},{id:'p1',l:'1',x:.05,y:.38,t:'io'},{id:'p2',l:'2',x:.15,y:.38,t:'io'},{id:'p3',l:'3',x:.25,y:.38,t:'io'},{id:'p4',l:'4',x:.35,y:.38,t:'io'},{id:'p5',l:'5',x:.45,y:.38,t:'io'},{id:'p6',l:'6',x:.55,y:.38,t:'io'},{id:'p7',l:'7',x:.65,y:.38,t:'io'},{id:'p8',l:'8',x:.75,y:.38,t:'io'},{id:'p9',l:'9',x:.85,y:.38,t:'io'},{id:'p10',l:'10',x:.95,y:.38,t:'io'},{id:'b1',l:'b1',x:.05,y:.78,t:'io'},{id:'b2',l:'b2',x:.25,y:.78,t:'io'},{id:'b3',l:'b3',x:.5,y:.78,t:'io'},{id:'b4',l:'b4',x:.75,y:.78,t:'io'},{id:'b5',l:'b5',x:.95,y:.78,t:'io'}]},
  {id:'bb_mini',cat:'board',l:'Mini Breadboard 170pt',i:'🟦',c:'#3B82F6',w:132,h:68,d:'Compact breadboard',p:[{id:'vcc',l:'+',x:.05,y:.15,t:'out'},{id:'gnd',l:'-',x:.95,y:.15,t:'out'},{id:'p1',l:'1',x:.1,y:.42,t:'io'},{id:'p2',l:'2',x:.3,y:.42,t:'io'},{id:'p3',l:'3',x:.5,y:.42,t:'io'},{id:'p4',l:'4',x:.7,y:.42,t:'io'},{id:'p5',l:'5',x:.9,y:.42,t:'io'},{id:'b1',l:'b1',x:.1,y:.82,t:'io'},{id:'b2',l:'b2',x:.9,y:.82,t:'io'}]},
  {id:'pcb',cat:'board',l:'Perf Board PCB',i:'🟩',c:'#00C48C',w:130,h:82,d:'Soldering perforated board',p:[{id:'a1',l:'A1',x:.1,y:.22,t:'io'},{id:'a2',l:'A2',x:.4,y:.22,t:'io'},{id:'b1',l:'B1',x:.1,y:.78,t:'io'},{id:'b2',l:'B2',x:.6,y:.78,t:'io'},{id:'b3',l:'B3',x:.9,y:.78,t:'io'}]},
  {id:'jumpers',cat:'board',l:'Jumper Wires (pack)',i:'🔗',c:'#888',w:80,h:42,d:'M-M M-F F-F wire sets',p:[{id:'a',l:'A',x:0,y:.5,t:'io'},{id:'b',l:'B',x:1,y:.5,t:'io'}]},
  {id:'chassis',cat:'board',l:'Robot Car Chassis',i:'🚗',c:'#EA580C',w:140,h:88,d:'2WD/4WD acrylic chassis',p:[{id:'m1',l:'M1+',x:0,y:.3,t:'in'},{id:'m2',l:'M1-',x:0,y:.55,t:'in'},{id:'m3',l:'M2+',x:1,y:.3,t:'in'},{id:'m4',l:'M2-',x:1,y:.55,t:'in'}]},
  // POWER
  {id:'bat9v',cat:'power',l:'Battery 9V',i:'🔋',c:'#F59E0B',w:88,h:55,d:'9V PP3 cell',p:[{id:'vcc',l:'+',x:1,y:.3,t:'out'},{id:'gnd',l:'-',x:1,y:.7,t:'out'}]},
  {id:'bat5v',cat:'power',l:'5V USB Power',i:'🔌',c:'#F59E0B',w:88,h:55,d:'5V regulated USB',p:[{id:'vcc',l:'5V',x:1,y:.3,t:'out'},{id:'gnd',l:'GND',x:1,y:.7,t:'out'}]},
  {id:'lipo',cat:'power',l:'LiPo 7.4V',i:'🔋',c:'#F59E0B',w:90,h:52,d:'Rechargeable robot battery',p:[{id:'vcc',l:'+',x:1,y:.3,t:'out'},{id:'gnd',l:'-',x:1,y:.7,t:'out'}]},
  {id:'solar',cat:'power',l:'Solar Panel 5V',i:'☀️',c:'#F59E0B',w:90,h:55,d:'Solar charging panel',p:[{id:'vcc',l:'5V',x:1,y:.3,t:'out'},{id:'gnd',l:'GND',x:1,y:.7,t:'out'}]},
  {id:'psu',cat:'power',l:'Breadboard PSU',i:'⚡',c:'#F59E0B',w:96,h:58,d:'3.3V/5V selectable',p:[{id:'v33',l:'3.3V',x:1,y:.22,t:'out'},{id:'v5',l:'5V',x:1,y:.5,t:'out'},{id:'gnd',l:'GND',x:1,y:.78,t:'out'}]},
  {id:'lm7805',cat:'power',l:'LM7805 Regulator',i:'⚙️',c:'#F59E0B',w:76,h:50,d:'Fixed 5V regulator',p:[{id:'in',l:'IN',x:0,y:.5,t:'in'},{id:'out',l:'OUT',x:1,y:.5,t:'out'},{id:'gnd',l:'GND',x:.5,y:1,t:'in'}]},
  // BRAIN
  {id:'arduino',cat:'brain',l:'Arduino Uno R3',i:'🧠',c:'#1A6BF0',w:126,h:118,d:'ATmega328P 16MHz beginner board',p:[{id:'5v',l:'5V',x:0,y:.1,t:'out'},{id:'3v',l:'3.3V',x:0,y:.22,t:'out'},{id:'gnd',l:'GND',x:0,y:.34,t:'out'},{id:'d2',l:'D2',x:1,y:.1,t:'io'},{id:'d3',l:'D3~',x:1,y:.2,t:'io'},{id:'d4',l:'D4',x:1,y:.3,t:'io'},{id:'d5',l:'D5~',x:1,y:.4,t:'io'},{id:'d6',l:'D6~',x:1,y:.5,t:'io'},{id:'d7',l:'D7',x:1,y:.6,t:'io'},{id:'d8',l:'D8',x:1,y:.7,t:'io'},{id:'d9',l:'D9~',x:1,y:.8,t:'io'},{id:'d10',l:'D10',x:1,y:.9,t:'io'},{id:'a0',l:'A0',x:0,y:.6,t:'in'},{id:'a1',l:'A1',x:0,y:.72,t:'in'},{id:'a2',l:'A2',x:0,y:.84,t:'in'}]},
  {id:'nano',cat:'brain',l:'Arduino Nano',i:'🧩',c:'#1A6BF0',w:100,h:82,d:'Compact breadboard-compatible',p:[{id:'5v',l:'5V',x:0,y:.2,t:'out'},{id:'gnd',l:'GND',x:0,y:.4,t:'out'},{id:'d2',l:'D2',x:1,y:.2,t:'io'},{id:'d3',l:'D3',x:1,y:.36,t:'io'},{id:'d5',l:'D5',x:1,y:.52,t:'io'},{id:'d6',l:'D6',x:1,y:.68,t:'io'},{id:'a0',l:'A0',x:0,y:.64,t:'in'},{id:'a1',l:'A1',x:0,y:.82,t:'in'}]},
  {id:'mega',cat:'brain',l:'Arduino Mega 2560',i:'🖥️',c:'#1A6BF0',w:132,h:108,d:'54 digital I/O big projects',p:[{id:'5v',l:'5V',x:0,y:.1,t:'out'},{id:'gnd',l:'GND',x:0,y:.24,t:'out'},{id:'d2',l:'D2',x:1,y:.1,t:'io'},{id:'d3',l:'D3',x:1,y:.22,t:'io'},{id:'d22',l:'D22',x:1,y:.5,t:'io'},{id:'a0',l:'A0',x:0,y:.52,t:'in'},{id:'a1',l:'A1',x:0,y:.68,t:'in'}]},
  {id:'esp32',cat:'brain',l:'ESP32 DevKit',i:'📶',c:'#1A6BF0',w:112,h:92,d:'WiFi+BT 240MHz dual-core',p:[{id:'3v',l:'3.3V',x:0,y:.14,t:'out'},{id:'gnd',l:'GND',x:0,y:.34,t:'out'},{id:'g2',l:'GPIO2',x:1,y:.14,t:'io'},{id:'g4',l:'GPIO4',x:1,y:.3,t:'io'},{id:'g5',l:'GPIO5',x:1,y:.46,t:'io'},{id:'adc',l:'ADC',x:1,y:.78,t:'in'}]},
  {id:'rpi',cat:'brain',l:'Raspberry Pi 4',i:'🍓',c:'#EC4899',w:122,h:102,d:'Linux SBC 4-core 1.8GHz',p:[{id:'5v',l:'5V',x:0,y:.15,t:'out'},{id:'gnd',l:'GND',x:0,y:.35,t:'out'},{id:'g17',l:'GPIO17',x:1,y:.2,t:'io'},{id:'sda',l:'SDA',x:1,y:.5,t:'io'},{id:'scl',l:'SCL',x:1,y:.7,t:'io'}]},
  {id:'attiny',cat:'brain',l:'ATtiny85',i:'🔬',c:'#1A6BF0',w:82,h:62,d:'8-pin ultra-compact MCU',p:[{id:'vcc',l:'VCC',x:0,y:.3,t:'in'},{id:'gnd',l:'GND',x:0,y:.7,t:'in'},{id:'p0',l:'PB0',x:1,y:.3,t:'io'},{id:'p1',l:'PB1',x:1,y:.6,t:'io'}]},
  // OUTPUT
  {id:'led_r',cat:'output',l:'LED Red',i:'🔴',c:'#EF4444',w:58,h:45,d:'5mm red LED',p:[{id:'a',l:'A+',x:0,y:.5,t:'in'},{id:'k',l:'K-',x:1,y:.5,t:'in'}]},
  {id:'led_g',cat:'output',l:'LED Green',i:'🟢',c:'#00C48C',w:58,h:45,d:'5mm green LED',p:[{id:'a',l:'A+',x:0,y:.5,t:'in'},{id:'k',l:'K-',x:1,y:.5,t:'in'}]},
  {id:'led_y',cat:'output',l:'LED Yellow',i:'🟡',c:'#F59E0B',w:58,h:45,d:'5mm yellow LED',p:[{id:'a',l:'A+',x:0,y:.5,t:'in'},{id:'k',l:'K-',x:1,y:.5,t:'in'}]},
  {id:'led_b',cat:'output',l:'LED Blue',i:'🔵',c:'#3B82F6',w:58,h:45,d:'5mm blue LED',p:[{id:'a',l:'A+',x:0,y:.5,t:'in'},{id:'k',l:'K-',x:1,y:.5,t:'in'}]},
  {id:'led_w',cat:'output',l:'LED White',i:'⚪',c:'#94a3b8',w:58,h:45,d:'5mm white LED',p:[{id:'a',l:'A+',x:0,y:.5,t:'in'},{id:'k',l:'K-',x:1,y:.5,t:'in'}]},
  {id:'led_rgb',cat:'output',l:'RGB LED (CC)',i:'🌈',c:'#8B5CF6',w:70,h:58,d:'Common cathode RGB LED',p:[{id:'r',l:'R',x:0,y:.3,t:'in'},{id:'g2',l:'G',x:0,y:.5,t:'in'},{id:'b2',l:'B',x:0,y:.7,t:'in'},{id:'k',l:'GND',x:1,y:.5,t:'in'}]},
  {id:'led_strip',cat:'output',l:'WS2812B LED Strip',i:'💡',c:'#F59E0B',w:92,h:50,d:'Addressable RGB strip',p:[{id:'vcc',l:'5V',x:0,y:.3,t:'in'},{id:'gnd',l:'GND',x:0,y:.6,t:'in'},{id:'din',l:'DIN',x:1,y:.5,t:'in'}]},
  {id:'buzzer_p',cat:'output',l:'Passive Buzzer',i:'🔔',c:'#EF4444',w:58,h:45,d:'Musical tones via tone()',p:[{id:'pos',l:'+',x:0,y:.5,t:'in'},{id:'neg',l:'-',x:1,y:.5,t:'in'}]},
  {id:'buzzer_a',cat:'output',l:'Active Buzzer',i:'🔊',c:'#EF4444',w:58,h:45,d:'Fixed-frequency beeper',p:[{id:'pos',l:'+',x:0,y:.5,t:'in'},{id:'neg',l:'-',x:1,y:.5,t:'in'}]},
  {id:'speaker',cat:'output',l:'Speaker 8Ω 0.5W',i:'📢',c:'#EF4444',w:70,h:54,d:'Audio output',p:[{id:'pos',l:'+',x:0,y:.5,t:'in'},{id:'neg',l:'-',x:1,y:.5,t:'in'}]},
  {id:'relay1',cat:'output',l:'Relay 5V Single',i:'🔀',c:'#EA580C',w:90,h:64,d:'Switch 240V AC loads',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'gnd',l:'GND',x:0,y:.5,t:'in'},{id:'in',l:'IN',x:0,y:.75,t:'in'},{id:'com',l:'COM',x:1,y:.35,t:'out'},{id:'no',l:'NO',x:1,y:.65,t:'out'}]},
  {id:'relay4',cat:'output',l:'4-Channel Relay',i:'🔀',c:'#EA580C',w:102,h:72,d:'4 independent relays',p:[{id:'vcc',l:'VCC',x:0,y:.2,t:'in'},{id:'gnd',l:'GND',x:0,y:.4,t:'in'},{id:'in1',l:'IN1',x:0,y:.6,t:'in'},{id:'in2',l:'IN2',x:0,y:.82,t:'in'},{id:'out1',l:'OUT1',x:1,y:.35,t:'out'},{id:'out2',l:'OUT2',x:1,y:.65,t:'out'}]},
  {id:'pump',cat:'output',l:'Mini Water Pump',i:'💧',c:'#0891B2',w:80,h:52,d:'DC pump 5V',p:[{id:'pos',l:'+',x:0,y:.5,t:'in'},{id:'neg',l:'-',x:1,y:.5,t:'in'}]},
  {id:'fan',cat:'output',l:'Cooling Fan 5V',i:'🌀',c:'#0891B2',w:70,h:52,d:'PWM-controllable fan',p:[{id:'vcc',l:'5V',x:0,y:.3,t:'in'},{id:'gnd',l:'GND',x:0,y:.6,t:'in'},{id:'pwm',l:'PWM',x:1,y:.5,t:'in'}]},
  {id:'laser',cat:'output',l:'Laser Module 5mW',i:'🔴',c:'#EF4444',w:80,h:50,d:'650nm red laser dot',p:[{id:'vcc',l:'VCC',x:0,y:.3,t:'in'},{id:'gnd',l:'GND',x:0,y:.6,t:'in'},{id:'sig',l:'SIG',x:1,y:.5,t:'in'}]},
  {id:'vibr',cat:'output',l:'Vibration Motor',i:'📳',c:'#8B5CF6',w:70,h:48,d:'Haptic feedback',p:[{id:'pos',l:'+',x:0,y:.5,t:'in'},{id:'neg',l:'-',x:1,y:.5,t:'in'}]},
  {id:'solenoid',cat:'output',l:'Solenoid Valve',i:'🚰',c:'#0891B2',w:88,h:56,d:'Liquid/air flow control',p:[{id:'vcc',l:'VCC',x:0,y:.4,t:'in'},{id:'gnd',l:'GND',x:1,y:.6,t:'in'}]},
  // DISPLAY
  {id:'lcd16',cat:'display',l:'LCD 16x2 I2C',i:'📺',c:'#0891B2',w:110,h:72,d:'16-char 2-line I2C LCD',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'gnd',l:'GND',x:0,y:.5,t:'in'},{id:'sda',l:'SDA',x:0,y:.75,t:'in'},{id:'scl',l:'SCL',x:1,y:.5,t:'in'}]},
  {id:'lcd20',cat:'display',l:'LCD 20x4 I2C',i:'📺',c:'#0891B2',w:118,h:72,d:'20-char 4-line LCD',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'gnd',l:'GND',x:0,y:.5,t:'in'},{id:'sda',l:'SDA',x:0,y:.75,t:'in'},{id:'scl',l:'SCL',x:1,y:.5,t:'in'}]},
  {id:'oled',cat:'display',l:'OLED 0.96" 128x64',i:'🖥️',c:'#0891B2',w:84,h:64,d:'I2C monochrome OLED',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'gnd',l:'GND',x:0,y:.5,t:'in'},{id:'sda',l:'SDA',x:0,y:.75,t:'in'},{id:'scl',l:'SCL',x:1,y:.5,t:'in'}]},
  {id:'tft',cat:'display',l:'TFT 2.4" Color LCD',i:'🎨',c:'#EC4899',w:102,h:70,d:'SPI 320x240 colour',p:[{id:'vcc',l:'VCC',x:0,y:.2,t:'in'},{id:'gnd',l:'GND',x:0,y:.4,t:'in'},{id:'cs',l:'CS',x:0,y:.65,t:'in'},{id:'sck',l:'SCK',x:1,y:.35,t:'in'},{id:'mosi',l:'MOSI',x:1,y:.6,t:'in'}]},
  {id:'tm1637',cat:'display',l:'TM1637 4-Digit',i:'🕐',c:'#0891B2',w:90,h:58,d:'4-digit 7-seg display',p:[{id:'vcc',l:'VCC',x:0,y:.3,t:'in'},{id:'gnd',l:'GND',x:0,y:.6,t:'in'},{id:'clk',l:'CLK',x:1,y:.35,t:'in'},{id:'dio',l:'DIO',x:1,y:.65,t:'in'}]},
  {id:'seg7',cat:'display',l:'7-Segment Single',i:'7️⃣',c:'#0891B2',w:80,h:62,d:'Single digit 0-9',p:[{id:'a',l:'A',x:0,y:.2,t:'in'},{id:'b',l:'B',x:0,y:.4,t:'in'},{id:'c',l:'C',x:0,y:.6,t:'in'},{id:'d',l:'D',x:0,y:.82,t:'in'},{id:'com',l:'COM',x:1,y:.5,t:'in'}]},
  {id:'neo',cat:'display',l:'NeoPixel Ring 24',i:'💫',c:'#8B5CF6',w:82,h:58,d:'WS2812 24-LED ring',p:[{id:'vcc',l:'5V',x:0,y:.3,t:'in'},{id:'gnd',l:'GND',x:0,y:.6,t:'in'},{id:'din',l:'DIN',x:1,y:.5,t:'in'}]},
  {id:'maxled',cat:'display',l:'MAX7219 8x8 Matrix',i:'⬛',c:'#0891B2',w:96,h:64,d:'8x8 LED dot matrix',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'gnd',l:'GND',x:0,y:.5,t:'in'},{id:'din',l:'DIN',x:0,y:.75,t:'in'},{id:'cs',l:'CS',x:1,y:.35,t:'in'},{id:'clk',l:'CLK',x:1,y:.65,t:'in'}]},
  // SENSOR
  {id:'hcsr04',cat:'sensor',l:'Ultrasonic HC-SR04',i:'📡',c:'#00C48C',w:110,h:74,d:'2–400cm distance',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'trig',l:'TRIG',x:0,y:.5,t:'in'},{id:'echo',l:'ECHO',x:0,y:.75,t:'out'},{id:'gnd',l:'GND',x:1,y:.5,t:'in'}]},
  {id:'ir_obs',cat:'sensor',l:'IR Obstacle Sensor',i:'👁️',c:'#00C48C',w:84,h:58,d:'Object detect 2-30cm',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'out',l:'OUT',x:0,y:.5,t:'out'},{id:'gnd',l:'GND',x:0,y:.75,t:'in'}]},
  {id:'ir_line',cat:'sensor',l:'IR Line Tracker (dual)',i:'👁️',c:'#00C48C',w:92,h:58,d:'Dual line-following sensor',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'s1',l:'S1',x:0,y:.5,t:'out'},{id:'s2',l:'S2',x:0,y:.7,t:'out'},{id:'gnd',l:'GND',x:0,y:.9,t:'in'}]},
  {id:'dht22',cat:'sensor',l:'DHT22 Temp+Humidity',i:'🌡️',c:'#00C48C',w:96,h:62,d:'-40~80°C 0-100%RH',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'data',l:'DATA',x:0,y:.5,t:'out'},{id:'gnd',l:'GND',x:0,y:.75,t:'in'}]},
  {id:'dht11',cat:'sensor',l:'DHT11 Temp+Humidity',i:'🌡️',c:'#00C48C',w:90,h:58,d:'Budget 0-50°C sensor',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'data',l:'DATA',x:0,y:.5,t:'out'},{id:'gnd',l:'GND',x:0,y:.75,t:'in'}]},
  {id:'bmp280',cat:'sensor',l:'BMP280 Pressure',i:'⛅',c:'#00C48C',w:92,h:62,d:'Temp + barometric I2C',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'gnd',l:'GND',x:0,y:.5,t:'in'},{id:'sda',l:'SDA',x:1,y:.35,t:'out'},{id:'scl',l:'SCL',x:1,y:.65,t:'in'}]},
  {id:'mpu6050',cat:'sensor',l:'MPU-6050 IMU',i:'🔄',c:'#00C48C',w:102,h:66,d:'6-axis gyro+accelerometer',p:[{id:'vcc',l:'VCC',x:0,y:.2,t:'in'},{id:'gnd',l:'GND',x:0,y:.4,t:'in'},{id:'sda',l:'SDA',x:0,y:.64,t:'out'},{id:'scl',l:'SCL',x:0,y:.82,t:'in'},{id:'int',l:'INT',x:1,y:.5,t:'out'}]},
  {id:'ldr',cat:'sensor',l:'LDR Photoresistor',i:'☀️',c:'#00C48C',w:78,h:52,d:'Light-dependent resistor',p:[{id:'a',l:'A',x:0,y:.5,t:'io'},{id:'b',l:'B',x:1,y:.5,t:'io'}]},
  {id:'pir',cat:'sensor',l:'PIR Motion Sensor',i:'🏃',c:'#00C48C',w:90,h:62,d:'Passive infrared motion',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'out',l:'OUT',x:0,y:.5,t:'out'},{id:'gnd',l:'GND',x:0,y:.75,t:'in'}]},
  {id:'btn',cat:'sensor',l:'Push Button',i:'🔘',c:'#00C48C',w:64,h:46,d:'Momentary tactile switch',p:[{id:'a',l:'A',x:0,y:.5,t:'in'},{id:'b',l:'B',x:1,y:.5,t:'out'}]},
  {id:'pot',cat:'sensor',l:'Potentiometer 10kΩ',i:'🎚️',c:'#00C48C',w:86,h:56,d:'Variable 0-1023 analog',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'wip',l:'OUT',x:0,y:.5,t:'out'},{id:'gnd',l:'GND',x:0,y:.75,t:'in'}]},
  {id:'mq2',cat:'sensor',l:'MQ-2 Gas/Smoke',i:'💨',c:'#00C48C',w:86,h:58,d:'LPG smoke CO H2',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'aout',l:'AOUT',x:0,y:.5,t:'out'},{id:'gnd',l:'GND',x:0,y:.75,t:'in'}]},
  {id:'mq135',cat:'sensor',l:'MQ-135 Air Quality',i:'💨',c:'#00C48C',w:90,h:58,d:'CO2 NH3 benzene',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'aout',l:'AOUT',x:0,y:.5,t:'out'},{id:'gnd',l:'GND',x:0,y:.75,t:'in'}]},
  {id:'soil',cat:'sensor',l:'Soil Moisture Sensor',i:'🌱',c:'#00C48C',w:90,h:58,d:'Capacitive moisture',p:[{id:'vcc',l:'VCC',x:0,y:.3,t:'in'},{id:'out',l:'AOUT',x:0,y:.6,t:'out'},{id:'gnd',l:'GND',x:1,y:.5,t:'in'}]},
  {id:'rain',cat:'sensor',l:'Rain Sensor',i:'🌧️',c:'#00C48C',w:86,h:56,d:'Water/rain detection',p:[{id:'vcc',l:'VCC',x:0,y:.3,t:'in'},{id:'out',l:'AOUT',x:0,y:.6,t:'out'},{id:'gnd',l:'GND',x:1,y:.5,t:'in'}]},
  {id:'flame',cat:'sensor',l:'Flame Sensor',i:'🔥',c:'#00C48C',w:86,h:56,d:'IR flame 760-1100nm',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'out',l:'OUT',x:0,y:.5,t:'out'},{id:'gnd',l:'GND',x:0,y:.75,t:'in'}]},
  {id:'sound',cat:'sensor',l:'Sound Sensor KY-038',i:'🎤',c:'#00C48C',w:86,h:56,d:'Microphone clap detect',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'dout',l:'DOUT',x:0,y:.5,t:'out'},{id:'aout',l:'AOUT',x:0,y:.72,t:'out'},{id:'gnd',l:'GND',x:1,y:.5,t:'in'}]},
  {id:'joystick',cat:'sensor',l:'Joystick Module',i:'🕹️',c:'#00C48C',w:86,h:68,d:'XY analog + Z button',p:[{id:'vcc',l:'VCC',x:0,y:.2,t:'in'},{id:'gnd',l:'GND',x:0,y:.4,t:'in'},{id:'vrx',l:'VRX',x:0,y:.6,t:'out'},{id:'vry',l:'VRY',x:0,y:.8,t:'out'},{id:'sw',l:'SW',x:1,y:.5,t:'out'}]},
  {id:'hx711',cat:'sensor',l:'HX711 Load Cell',i:'⚖️',c:'#00C48C',w:90,h:62,d:'Weight/force amplifier',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'gnd',l:'GND',x:0,y:.5,t:'in'},{id:'dout',l:'DOUT',x:1,y:.35,t:'out'},{id:'sck',l:'SCK',x:1,y:.65,t:'in'}]},
  {id:'encoder',cat:'sensor',l:'Rotary Encoder',i:'🔄',c:'#00C48C',w:86,h:62,d:'360° encoder + button',p:[{id:'vcc',l:'VCC',x:0,y:.2,t:'in'},{id:'gnd',l:'GND',x:0,y:.4,t:'in'},{id:'clk',l:'CLK',x:0,y:.6,t:'out'},{id:'dt',l:'DT',x:0,y:.82,t:'out'},{id:'sw',l:'SW',x:1,y:.5,t:'out'}]},
  {id:'gps',cat:'sensor',l:'GPS NEO-6M',i:'🛰️',c:'#00C48C',w:96,h:64,d:'NMEA GPS positioning',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'gnd',l:'GND',x:0,y:.5,t:'in'},{id:'tx',l:'TX',x:1,y:.35,t:'out'},{id:'rx',l:'RX',x:1,y:.65,t:'in'}]},
  {id:'color',cat:'sensor',l:'TCS34725 Color',i:'🌈',c:'#00C48C',w:100,h:62,d:'RGB color recognition',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'gnd',l:'GND',x:0,y:.5,t:'in'},{id:'sda',l:'SDA',x:1,y:.35,t:'out'},{id:'scl',l:'SCL',x:1,y:.65,t:'in'}]},
  // PASSIVE
  {id:'r220',cat:'passive',l:'Resistor 220Ω',i:'〰',c:'#888',w:64,h:40,d:'LED current limiter',p:[{id:'a',l:'A',x:0,y:.5,t:'in'},{id:'b',l:'B',x:1,y:.5,t:'in'}]},
  {id:'r1k',cat:'passive',l:'Resistor 1kΩ',i:'〰',c:'#888',w:64,h:40,d:'General purpose',p:[{id:'a',l:'A',x:0,y:.5,t:'in'},{id:'b',l:'B',x:1,y:.5,t:'in'}]},
  {id:'r10k',cat:'passive',l:'Resistor 10kΩ',i:'〰',c:'#555',w:64,h:40,d:'Pull-up/pull-down',p:[{id:'a',l:'A',x:0,y:.5,t:'in'},{id:'b',l:'B',x:1,y:.5,t:'in'}]},
  {id:'r100k',cat:'passive',l:'Resistor 100kΩ',i:'〰',c:'#333',w:64,h:40,d:'High-value resistor',p:[{id:'a',l:'A',x:0,y:.5,t:'in'},{id:'b',l:'B',x:1,y:.5,t:'in'}]},
  {id:'c100u',cat:'passive',l:'Capacitor 100µF',i:'⊣⊢',c:'#0891B2',w:56,h:42,d:'Electrolytic smoothing',p:[{id:'pos',l:'+',x:0,y:.5,t:'in'},{id:'neg',l:'-',x:1,y:.5,t:'in'}]},
  {id:'c100n',cat:'passive',l:'Capacitor 100nF',i:'⊣⊢',c:'#0891B2',w:56,h:42,d:'Bypass/decoupling',p:[{id:'a',l:'A',x:0,y:.5,t:'in'},{id:'b',l:'B',x:1,y:.5,t:'in'}]},
  {id:'c10u',cat:'passive',l:'Capacitor 10µF',i:'⊣⊢',c:'#0891B2',w:56,h:42,d:'Filter capacitor',p:[{id:'pos',l:'+',x:0,y:.5,t:'in'},{id:'neg',l:'-',x:1,y:.5,t:'in'}]},
  {id:'npn',cat:'passive',l:'NPN Transistor BC547',i:'△',c:'#EA580C',w:66,h:52,d:'NPN switch/amplifier',p:[{id:'b',l:'B',x:0,y:.5,t:'in'},{id:'c',l:'C',x:1,y:.25,t:'in'},{id:'e',l:'E',x:1,y:.75,t:'out'}]},
  {id:'pnp',cat:'passive',l:'PNP Transistor BC557',i:'▽',c:'#EA580C',w:66,h:52,d:'PNP switch/amplifier',p:[{id:'b',l:'B',x:0,y:.5,t:'in'},{id:'c',l:'C',x:1,y:.25,t:'in'},{id:'e',l:'E',x:1,y:.75,t:'out'}]},
  {id:'diode',cat:'passive',l:'Diode 1N4007',i:'▷',c:'#EA580C',w:64,h:40,d:'Rectifier/flyback',p:[{id:'a',l:'A+',x:0,y:.5,t:'in'},{id:'k',l:'K-',x:1,y:.5,t:'in'}]},
  {id:'zener',cat:'passive',l:'Zener 5.1V',i:'▷',c:'#EA580C',w:64,h:40,d:'Voltage regulation',p:[{id:'a',l:'A+',x:0,y:.5,t:'in'},{id:'k',l:'K-',x:1,y:.5,t:'in'}]},
  {id:'switch',cat:'passive',l:'Toggle Switch',i:'🔛',c:'#888',w:66,h:44,d:'Manual on/off toggle',p:[{id:'a',l:'A',x:0,y:.5,t:'in'},{id:'b',l:'B',x:1,y:.5,t:'out'}]},
  {id:'ne555',cat:'passive',l:'NE555 Timer IC',i:'⏱️',c:'#EA580C',w:82,h:62,d:'Classic astable/monostable',p:[{id:'vcc',l:'VCC',x:0,y:.2,t:'in'},{id:'gnd',l:'GND',x:0,y:.8,t:'in'},{id:'trig',l:'TRIG',x:1,y:.35,t:'in'},{id:'out',l:'OUT',x:1,y:.65,t:'out'}]},
  {id:'sr595',cat:'passive',l:'74HC595 Shift Reg.',i:'🔄',c:'#EA580C',w:100,h:64,d:'8-bit serial-to-parallel',p:[{id:'ds',l:'DS',x:0,y:.3,t:'in'},{id:'shcp',l:'SHCP',x:0,y:.55,t:'in'},{id:'stcp',l:'STCP',x:0,y:.78,t:'in'},{id:'qa',l:'QA-H',x:1,y:.5,t:'out'},{id:'vcc',l:'VCC',x:.5,y:0,t:'in'}]},
  {id:'dip4',cat:'passive',l:'DIP Switch 4-bit',i:'🔲',c:'#888',w:82,h:54,d:'4 individual switches',p:[{id:'s1',l:'S1',x:0,y:.3,t:'out'},{id:'s2',l:'S2',x:0,y:.55,t:'out'},{id:'s3',l:'S3',x:0,y:.78,t:'out'},{id:'com',l:'COM',x:1,y:.5,t:'in'}]},
  // MOTOR
  {id:'dc_motor',cat:'motor',l:'DC Motor 5V',i:'⚙️',c:'#8B5CF6',w:80,h:58,d:'Generic DC drive motor',p:[{id:'p',l:'+',x:0,y:.35,t:'in'},{id:'n',l:'-',x:0,y:.65,t:'in'}]},
  {id:'gear_motor',cat:'motor',l:'Geared DC Motor',i:'⚙️',c:'#8B5CF6',w:86,h:58,d:'High-torque gearbox',p:[{id:'p',l:'+',x:0,y:.35,t:'in'},{id:'n',l:'-',x:0,y:.65,t:'in'}]},
  {id:'servo_sg90',cat:'motor',l:'Servo SG90 (9g)',i:'🔩',c:'#8B5CF6',w:86,h:64,d:'Micro servo 0-180°',p:[{id:'sig',l:'SIG',x:0,y:.3,t:'in'},{id:'vcc',l:'VCC',x:0,y:.56,t:'in'},{id:'gnd',l:'GND',x:0,y:.82,t:'in'}]},
  {id:'servo_mg',cat:'motor',l:'Servo MG995 (55g)',i:'🔩',c:'#8B5CF6',w:92,h:66,d:'High-torque metal gear',p:[{id:'sig',l:'SIG',x:0,y:.3,t:'in'},{id:'vcc',l:'VCC',x:0,y:.56,t:'in'},{id:'gnd',l:'GND',x:0,y:.82,t:'in'}]},
  {id:'servo_360',cat:'motor',l:'Continuous Servo 360°',i:'🔩',c:'#8B5CF6',w:92,h:64,d:'Continuous rotation servo',p:[{id:'sig',l:'SIG',x:0,y:.3,t:'in'},{id:'vcc',l:'VCC',x:0,y:.56,t:'in'},{id:'gnd',l:'GND',x:0,y:.82,t:'in'}]},
  {id:'stepper',cat:'motor',l:'Stepper 28BYJ-48',i:'🌀',c:'#8B5CF6',w:90,h:62,d:'5V 4-phase stepper',p:[{id:'a1',l:'A1',x:0,y:.25,t:'in'},{id:'a2',l:'A2',x:0,y:.5,t:'in'},{id:'b1',l:'B1',x:0,y:.75,t:'in'},{id:'b2',l:'B2',x:1,y:.5,t:'in'}]},
  {id:'stepper_nema',cat:'motor',l:'NEMA17 Stepper',i:'🌀',c:'#8B5CF6',w:90,h:62,d:'Bipolar CNC/3D print',p:[{id:'a1',l:'A1',x:0,y:.25,t:'in'},{id:'a2',l:'A2',x:0,y:.5,t:'in'},{id:'b1',l:'B1',x:0,y:.75,t:'in'},{id:'b2',l:'B2',x:1,y:.5,t:'in'}]},
  {id:'enc_motor',cat:'motor',l:'DC Motor + Encoder',i:'⚙️',c:'#8B5CF6',w:96,h:66,d:'Speed-feedback motor',p:[{id:'p',l:'+',x:0,y:.3,t:'in'},{id:'n',l:'-',x:0,y:.55,t:'in'},{id:'enc',l:'ENC',x:0,y:.8,t:'out'}]},
  // IC DRIVERS
  {id:'l298n',cat:'ic',l:'L298N Motor Driver',i:'🔌',c:'#0F6E56',w:108,h:90,d:'Dual H-bridge 2A each',p:[{id:'in1',l:'IN1',x:0,y:.22,t:'in'},{id:'in2',l:'IN2',x:0,y:.44,t:'in'},{id:'in3',l:'IN3',x:0,y:.66,t:'in'},{id:'in4',l:'IN4',x:0,y:.88,t:'in'},{id:'out1',l:'OUT1',x:1,y:.3,t:'out'},{id:'out2',l:'OUT2',x:1,y:.5,t:'out'},{id:'out3',l:'OUT3',x:1,y:.7,t:'out'},{id:'vcc',l:'VCC',x:.5,y:0,t:'in'},{id:'gnd',l:'GND',x:.5,y:1,t:'in'}]},
  {id:'tb6612',cat:'ic',l:'TB6612 Motor Driver',i:'🔌',c:'#0F6E56',w:100,h:72,d:'Dual H-bridge 1.2A compact',p:[{id:'pwma',l:'PWMA',x:0,y:.25,t:'in'},{id:'ain1',l:'AIN1',x:0,y:.48,t:'in'},{id:'ain2',l:'AIN2',x:0,y:.7,t:'in'},{id:'ao1',l:'AO1',x:1,y:.3,t:'out'},{id:'ao2',l:'AO2',x:1,y:.56,t:'out'},{id:'vcc',l:'VCC',x:.5,y:0,t:'in'}]},
  {id:'uln2003',cat:'ic',l:'ULN2003 Stepper Drv',i:'🔌',c:'#0F6E56',w:94,h:66,d:'7-Darlington stepper driver',p:[{id:'in1',l:'IN1',x:0,y:.2,t:'in'},{id:'in2',l:'IN2',x:0,y:.4,t:'in'},{id:'in3',l:'IN3',x:0,y:.6,t:'in'},{id:'in4',l:'IN4',x:0,y:.82,t:'in'},{id:'out',l:'OUT',x:1,y:.5,t:'out'}]},
  {id:'a4988',cat:'ic',l:'A4988 Stepper Driver',i:'🔌',c:'#0F6E56',w:96,h:70,d:'Microstepping CNC driver',p:[{id:'step',l:'STEP',x:0,y:.25,t:'in'},{id:'dir',l:'DIR',x:0,y:.5,t:'in'},{id:'out1',l:'1A',x:1,y:.3,t:'out'},{id:'out2',l:'2A',x:1,y:.6,t:'out'},{id:'vcc',l:'VCC',x:.5,y:0,t:'in'}]},
  {id:'pca9685',cat:'ic',l:'PCA9685 16ch PWM',i:'🎛️',c:'#0F6E56',w:107,h:74,d:'I2C 16-servo/PWM driver',p:[{id:'vcc',l:'VCC',x:0,y:.2,t:'in'},{id:'gnd',l:'GND',x:0,y:.4,t:'in'},{id:'sda',l:'SDA',x:0,y:.64,t:'in'},{id:'scl',l:'SCL',x:0,y:.84,t:'in'},{id:'p0',l:'CH0',x:1,y:.3,t:'out'},{id:'p1',l:'CH1',x:1,y:.55,t:'out'},{id:'p2',l:'CH2',x:1,y:.8,t:'out'}]},
  {id:'lm358',cat:'ic',l:'LM358 Op-Amp',i:'🔺',c:'#EA580C',w:80,h:64,d:'Dual operational amplifier',p:[{id:'vcc',l:'VCC',x:0,y:.2,t:'in'},{id:'gnd',l:'GND',x:0,y:.8,t:'in'},{id:'in_p',l:'IN+',x:1,y:.35,t:'in'},{id:'in_n',l:'IN-',x:1,y:.55,t:'in'},{id:'out',l:'OUT',x:.5,y:0,t:'out'}]},
  // COMMS
  {id:'hc05',cat:'comms',l:'HC-05 Bluetooth',i:'🔷',c:'#3B82F6',w:96,h:62,d:'Serial Bluetooth classic',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'gnd',l:'GND',x:0,y:.5,t:'in'},{id:'tx',l:'TX',x:0,y:.75,t:'out'},{id:'rx',l:'RX',x:1,y:.5,t:'in'}]},
  {id:'nrf24',cat:'comms',l:'nRF24L01 2.4GHz',i:'📻',c:'#3B82F6',w:92,h:62,d:'Wireless 1km module',p:[{id:'vcc',l:'3.3V',x:0,y:.25,t:'in'},{id:'gnd',l:'GND',x:0,y:.5,t:'in'},{id:'mosi',l:'MOSI',x:1,y:.2,t:'in'},{id:'miso',l:'MISO',x:1,y:.4,t:'out'},{id:'sck',l:'SCK',x:1,y:.6,t:'in'},{id:'csn',l:'CSN',x:1,y:.82,t:'in'}]},
  {id:'rfid',cat:'comms',l:'RFID RC522',i:'📟',c:'#3B82F6',w:92,h:64,d:'13.56MHz card reader',p:[{id:'vcc',l:'3.3V',x:0,y:.2,t:'in'},{id:'gnd',l:'GND',x:0,y:.4,t:'in'},{id:'sda',l:'SDA',x:0,y:.6,t:'in'},{id:'sck',l:'SCK',x:0,y:.82,t:'in'},{id:'mosi',l:'MOSI',x:1,y:.35,t:'in'},{id:'miso',l:'MISO',x:1,y:.65,t:'out'}]},
  {id:'rtc',cat:'comms',l:'DS3231 RTC',i:'⏰',c:'#3B82F6',w:96,h:60,d:'Accurate I2C real-time clock',p:[{id:'vcc',l:'VCC',x:0,y:.3,t:'in'},{id:'gnd',l:'GND',x:0,y:.6,t:'in'},{id:'sda',l:'SDA',x:1,y:.35,t:'out'},{id:'scl',l:'SCL',x:1,y:.65,t:'out'}]},
  {id:'esp8266',cat:'comms',l:'ESP8266 WiFi Module',i:'📶',c:'#3B82F6',w:94,h:62,d:'Serial IoT WiFi module',p:[{id:'vcc',l:'3.3V',x:0,y:.25,t:'in'},{id:'gnd',l:'GND',x:0,y:.5,t:'in'},{id:'tx',l:'TX',x:0,y:.75,t:'out'},{id:'rx',l:'RX',x:1,y:.5,t:'in'}]},
  {id:'lora',cat:'comms',l:'LoRa SX1278 433MHz',i:'📡',c:'#3B82F6',w:94,h:64,d:'Long-range radio',p:[{id:'vcc',l:'VCC',x:0,y:.25,t:'in'},{id:'gnd',l:'GND',x:0,y:.5,t:'in'},{id:'mosi',l:'MOSI',x:1,y:.3,t:'in'},{id:'miso',l:'MISO',x:1,y:.55,t:'out'},{id:'nss',l:'NSS',x:1,y:.82,t:'in'}]},
  {id:'sim800',cat:'comms',l:'SIM800L GSM/SMS',i:'📱',c:'#3B82F6',w:94,h:64,d:'2G cellular SMS calls',p:[{id:'vcc',l:'4V',x:0,y:.25,t:'in'},{id:'gnd',l:'GND',x:0,y:.5,t:'in'},{id:'tx',l:'TX',x:1,y:.35,t:'out'},{id:'rx',l:'RX',x:1,y:.65,t:'in'}]},
  {id:'eeprom',cat:'comms',l:'EEPROM AT24C256',i:'💾',c:'#888',w:90,h:58,d:'32KB I2C non-volatile mem',p:[{id:'vcc',l:'VCC',x:0,y:.3,t:'in'},{id:'gnd',l:'GND',x:0,y:.6,t:'in'},{id:'sda',l:'SDA',x:1,y:.4,t:'io'},{id:'scl',l:'SCL',x:1,y:.65,t:'in'}]},
];

// ── 20 GUIDED PROJECTS ──
const PROJ=[
  {id:'traffic',n:'Traffic Light System',i:'🚦',d:'easy',desc:'3-LED traffic light: RED 4s → YELLOW 1s → GREEN 4s. The classic first project.',comps:['arduino','breadboard','led_r','led_y','led_g','r220','r220','r220','bat5v'],
   steps:['Red LED: A+ → 220Ω → D2. K- → GND rail','Yellow LED: A+ → 220Ω → D3. K- → GND rail','Green LED: A+ → 220Ω → D4. K- → GND rail','Arduino 5V → breadboard (+) rail. GND → (-) rail','Upload code — open Serial Monitor 9600 baud'],
   sim:['[BOOT] Traffic Light v1.0','[D2] RED ON (4000ms)','[D3] YELLOW ON (1000ms)','[D4] GREEN ON (4000ms)','[D4] GREEN flashing 3x...','[LOOP] Repeating cycle'],
   code:'<span class="cm">// Traffic Light — Giant Tech Academy</span>\n<span class="kw">#define</span> RED 2\n<span class="kw">#define</span> YLW 3\n<span class="kw">#define</span> GRN 4\n<span class="kw">void</span> <span class="fn">setup</span>(){\n  pinMode(RED,OUTPUT); pinMode(YLW,OUTPUT); pinMode(GRN,OUTPUT);\n  Serial.<span class="fn">begin</span>(<span class="nm">9600</span>);\n}\n<span class="kw">void</span> <span class="fn">loop</span>(){\n  digitalWrite(RED,HIGH); delay(<span class="nm">4000</span>); digitalWrite(RED,LOW);\n  digitalWrite(YLW,HIGH); delay(<span class="nm">1000</span>); digitalWrite(YLW,LOW);\n  digitalWrite(GRN,HIGH); delay(<span class="nm">4000</span>);\n  <span class="kw">for</span>(<span class="kw">int</span> i=<span class="nm">0</span>;i<<span class="nm">3</span>;i++){\n    digitalWrite(GRN,LOW); delay(<span class="nm">300</span>);\n    digitalWrite(GRN,HIGH); delay(<span class="nm">300</span>);\n  }\n  digitalWrite(GRN,LOW);\n}'},
  {id:'sos',n:'SOS Morse Code Blinker',i:'🆘',d:'easy',desc:'LED blinks SOS in Morse code on button press.',comps:['arduino','breadboard','led_r','r220','btn','bat5v'],
   steps:['LED: A+ → 220Ω → D13. K- → GND','Button: one leg → D2, other → GND','Press button to trigger SOS','Dots=200ms, Dashes=600ms'],
   sim:['[BOOT] SOS Blinker ready','[BTN] Pressed — SOS!','[S] . . . short','[O] — — — long','[S] . . . short','[PAUSE] 2s gap'],
   code:'<span class="cm">// SOS Morse — Giant Tech Academy</span>\n<span class="kw">#define</span> LED 13\n<span class="kw">#define</span> BTN 2\n<span class="kw">void</span> <span class="fn">blink</span>(<span class="kw">int</span> t){digitalWrite(LED,HIGH);delay(t);digitalWrite(LED,LOW);delay(<span class="nm">150</span>);}\n<span class="kw">void</span> <span class="fn">sos</span>(){\n  <span class="kw">for</span>(<span class="kw">int</span> i=<span class="nm">0</span>;i<<span class="nm">3</span>;i++) <span class="fn">blink</span>(<span class="nm">200</span>);\n  <span class="kw">for</span>(<span class="kw">int</span> i=<span class="nm">0</span>;i<<span class="nm">3</span>;i++) <span class="fn">blink</span>(<span class="nm">600</span>);\n  <span class="kw">for</span>(<span class="kw">int</span> i=<span class="nm">0</span>;i<<span class="nm">3</span>;i++) <span class="fn">blink</span>(<span class="nm">200</span>);\n}\n<span class="kw">void</span> <span class="fn">setup</span>(){pinMode(LED,OUTPUT);pinMode(BTN,INPUT_PULLUP);}\n<span class="kw">void</span> <span class="fn">loop</span>(){<span class="kw">if</span>(!digitalRead(BTN)){<span class="fn">sos</span>();delay(<span class="nm">2000</span>);}}'},
  {id:'dimmer',n:'LED Brightness Dimmer',i:'🔆',d:'easy',desc:'Pot controls LED brightness via PWM analogWrite.',comps:['arduino','breadboard','led_w','r220','pot','bat5v'],
   steps:['Pot: left→5V, right→GND, wiper→A0','LED: A+ → 220Ω → D9 (PWM). K- → GND','Turn pot — brightness changes smoothly'],
   sim:['[BOOT] Dimmer ready','[POT] 0 → PWM:0 OFF','[POT] 512 → PWM:128 Half','[POT] 1023 → PWM:255 MAX'],
   code:'<span class="cm">// LED Dimmer — Giant Tech Academy</span>\n<span class="kw">void</span> <span class="fn">setup</span>(){pinMode(<span class="nm">9</span>,OUTPUT);Serial.<span class="fn">begin</span>(<span class="nm">9600</span>);}\n<span class="kw">void</span> <span class="fn">loop</span>(){\n  <span class="kw">int</span> v=analogRead(A0);\n  analogWrite(<span class="nm">9</span>,map(v,<span class="nm">0</span>,<span class="nm">1023</span>,<span class="nm">0</span>,<span class="nm">255</span>));\n  Serial.<span class="fn">println</span>(v); delay(<span class="nm">50</span>);\n}'},
  {id:'dice',n:'Electronic Dice 7-Segment',i:'🎲',d:'easy',desc:'Press button to roll 1-6 on 7-segment display.',comps:['arduino','breadboard','seg7','btn','r220','r220','r220','bat5v'],
   steps:['7-Seg: A→D2,B→D3,C→D4,D→D5,E→D6,F→D7,G→D8 each 220Ω','Common cathode → GND','Button → D9','Press to roll!'],
   sim:['[BOOT] Dice ready','[BTN] Roll! → 4','[SEG] Segments ON → 4','[BTN] Roll! → 6'],
   code:'<span class="cm">// Dice — Giant Tech Academy</span>\n<span class="kw">byte</span> segs[<span class="nm">7</span>]={2,3,4,5,6,7,8};\n<span class="kw">byte</span> nums[<span class="nm">6</span>][<span class="nm">7</span>]={{0,1,1,0,0,0,0},{1,1,0,1,1,0,1},{1,1,1,1,0,0,1},{0,1,1,0,0,1,1},{1,0,1,1,0,1,1},{1,0,1,1,1,1,1}};\n<span class="kw">void</span> <span class="fn">setup</span>(){<span class="kw">for</span>(<span class="kw">int</span> s:segs)pinMode(s,OUTPUT);pinMode(<span class="nm">9</span>,INPUT_PULLUP);randomSeed(analogRead(A0));}\n<span class="kw">void</span> <span class="fn">loop</span>(){<span class="kw">if</span>(!digitalRead(<span class="nm">9</span>)){<span class="kw">int</span> n=random(<span class="nm">0</span>,<span class="nm">6</span>);<span class="kw">for</span>(<span class="kw">int</span> i=<span class="nm">0</span>;i<<span class="nm">7</span>;i++)digitalWrite(segs[i],nums[n][i]);delay(<span class="nm">300</span>);}}'},
  {id:'piano',n:'Mini Piano + Theremin',i:'🎹',d:'easy',desc:'4 buttons play C D E F notes. LDR controls pitch.',comps:['arduino','breadboard','buzzer_p','btn','btn','btn','btn','ldr','r10k','bat5v'],
   steps:['4 buttons → D2,D3,D4,D5 (INPUT_PULLUP)','Passive buzzer → D8','LDR voltage divider → A0','Wave hand over LDR for theremin effect'],
   sim:['[BOOT] Piano ready','[D2] C 262Hz','[D3] D 294Hz','[LDR] Theremin 800Hz'],
   code:'<span class="cm">// Piano — Giant Tech Academy</span>\n<span class="kw">int</span> btns[]={2,3,4,5},notes[]={262,294,330,349};\n<span class="kw">void</span> <span class="fn">setup</span>(){<span class="kw">for</span>(<span class="kw">int</span> b:btns)pinMode(b,INPUT_PULLUP);}\n<span class="kw">void</span> <span class="fn">loop</span>(){\n  <span class="kw">bool</span> played=<span class="kw">false</span>;\n  <span class="kw">for</span>(<span class="kw">int</span> i=<span class="nm">0</span>;i<<span class="nm">4</span>;i++)if(!digitalRead(btns[i])){tone(<span class="nm">8</span>,notes[i]);played=<span class="kw">true</span>;}\n  <span class="kw">if</span>(!played){<span class="kw">int</span> l=analogRead(A0);<span class="kw">if</span>(l<<span class="nm">900</span>)tone(<span class="nm">8</span>,map(l,<span class="nm">0</span>,<span class="nm">900</span>,<span class="nm">100</span>,<span class="nm">2000</span>));<span class="kw">else</span> noTone(<span class="nm">8</span>);}\n  delay(<span class="nm">20</span>);\n}'},
  {id:'blinker555',n:'555 Timer Blinker (No Code!)',i:'⏱️',d:'easy',desc:'Pure hardware blinker using NE555. No microcontroller needed!',comps:['breadboard','ne555','r1k','r10k','c100n','c10u','led_r','r220','bat9v'],
   steps:['555 pin1→GND pin8→9V','Pins 2+6 bridge → 10µF cap → GND','Pin7→10kΩ→9V. Pin7→1kΩ→Pin6','Pin3 (OUT) → 220Ω → LED → GND','Pin5 → 100nF → GND (bypass)','No code! Pure hardware oscillator'],
   sim:['[POWER] 9V on — no code needed!','[555] Capacitor charging via R1+R2','[OUT] Pin3 HIGH → LED ON','[555] Discharging via R2','[OUT] Pin3 LOW → LED OFF','[OSC] ~7Hz with 10µF+10kΩ'],
   code:'<span class="cm">/* 555 Astable — NO CODE NEEDED!\n\n   Connections:\n   Pin 1 → GND    Pin 8 → 9V\n   Pin 2+6 → 10µF → GND\n   Pin 7 → 10kΩ → 9V\n   Pin 7 → 1kΩ → Pin 6\n   Pin 3 → 220Ω → LED → GND\n   Pin 5 → 100nF → GND\n\n   f = 1.44 / ((R1+2xR2) x C)\n   = 1.44/(21000x0.00001) ≈ 7Hz\n\n   Giant Tech Academy */</span>'},
  {id:'obstacle',n:'Obstacle Avoidance Robot',i:'🤖',d:'med',desc:'HC-SR04 detects walls and steers robot away using L298N.',comps:['arduino','breadboard','hcsr04','l298n','dc_motor','dc_motor','bat9v'],
   steps:['Ultrasonic: VCC→5V, GND→GND, TRIG→D2, ECHO→D3','L298N: IN1→D5, IN2→D6, IN3→D7, IN4→D8','Motors → OUT1/OUT2 and OUT3/OUT4','L298N VCC → 9V battery (separate from Arduino)'],
   sim:['[BOOT] Obstacle bot init','[SENS] 85cm → FORWARD','[SENS] 17cm → STOP!','[MOT] Reversing...','[MOT] Turning right','[SENS] 64cm → FORWARD'],
   code:'<span class="cm">// Obstacle Bot — Giant Tech Academy</span>\n<span class="kw">#define</span> TRIG 2\n<span class="kw">#define</span> ECHO 3\n<span class="kw">int</span> p[]={5,6,7,8};\n<span class="kw">long</span> <span class="fn">dist</span>(){digitalWrite(TRIG,LOW);delayMicroseconds(<span class="nm">2</span>);digitalWrite(TRIG,HIGH);delayMicroseconds(<span class="nm">10</span>);digitalWrite(TRIG,LOW);<span class="kw">return</span> pulseIn(ECHO,HIGH)*<span class="nm">0.034</span>/<span class="nm">2</span>;}\n<span class="kw">void</span> <span class="fn">fwd</span>(){digitalWrite(<span class="nm">5</span>,<span class="nm">1</span>);digitalWrite(<span class="nm">6</span>,<span class="nm">0</span>);digitalWrite(<span class="nm">7</span>,<span class="nm">1</span>);digitalWrite(<span class="nm">8</span>,<span class="nm">0</span>);}\n<span class="kw">void</span> <span class="fn">stp</span>(){<span class="kw">for</span>(<span class="kw">int</span> x:p)digitalWrite(x,<span class="nm">0</span>);}\n<span class="kw">void</span> <span class="fn">rev</span>(){digitalWrite(<span class="nm">5</span>,<span class="nm">0</span>);digitalWrite(<span class="nm">6</span>,<span class="nm">1</span>);digitalWrite(<span class="nm">7</span>,<span class="nm">0</span>);digitalWrite(<span class="nm">8</span>,<span class="nm">1</span>);}\n<span class="kw">void</span> <span class="fn">setup</span>(){pinMode(TRIG,OUTPUT);pinMode(ECHO,INPUT);<span class="kw">for</span>(<span class="kw">int</span> x:p)pinMode(x,OUTPUT);}\n<span class="kw">void</span> <span class="fn">loop</span>(){<span class="kw">long</span> d=<span class="fn">dist</span>();<span class="kw">if</span>(d<<span class="nm">20</span>){<span class="fn">stp</span>();delay(<span class="nm">200</span>);<span class="fn">rev</span>();delay(<span class="nm">400</span>);<span class="fn">stp</span>();}<span class="kw">else</span> <span class="fn">fwd</span>();delay(<span class="nm">80</span>);}'},
  {id:'line',n:'Line Follower Robot',i:'🏎️',d:'med',desc:'Dual IR sensors keep robot on a black tape line track.',comps:['arduino','breadboard','ir_line','l298n','dc_motor','dc_motor','bat9v'],
   steps:['Dual IR sensor: VCC→5V, GND→GND, S1→D4, S2→D5','L298N: IN1/IN2→D6/D7 (left), IN3/IN4→D8/D9 (right)','Sensor height: 1-2cm above white surface','Black electrical tape on white card as track'],
   sim:['[BOOT] Line follower active','[L:1 R:1] → FORWARD','[L:0 R:1] → TURN LEFT','[L:1 R:0] → TURN RIGHT','[L:0 R:0] → STOP'],
   code:'<span class="cm">// Line Follower — Giant Tech Academy</span>\n<span class="kw">void</span> <span class="fn">mtr</span>(<span class="kw">int</span> a,<span class="kw">int</span> b,<span class="kw">int</span> c,<span class="kw">int</span> d){digitalWrite(<span class="nm">6</span>,a);digitalWrite(<span class="nm">7</span>,b);digitalWrite(<span class="nm">8</span>,c);digitalWrite(<span class="nm">9</span>,d);}\n<span class="kw">void</span> <span class="fn">setup</span>(){pinMode(<span class="nm">4</span>,INPUT);pinMode(<span class="nm">5</span>,INPUT);<span class="kw">for</span>(<span class="kw">int</span> p:{6,7,8,9})pinMode(p,OUTPUT);}\n<span class="kw">void</span> <span class="fn">loop</span>(){\n  <span class="kw">bool</span> L=!digitalRead(<span class="nm">4</span>),R=!digitalRead(<span class="nm">5</span>);\n  <span class="kw">if</span>(L&&R)        <span class="fn">mtr</span>(<span class="nm">1</span>,<span class="nm">0</span>,<span class="nm">1</span>,<span class="nm">0</span>);\n  <span class="kw">else if</span>(!L&&R)  <span class="fn">mtr</span>(<span class="nm">0</span>,<span class="nm">1</span>,<span class="nm">1</span>,<span class="nm">0</span>);\n  <span class="kw">else if</span>(L&&!R)  <span class="fn">mtr</span>(<span class="nm">1</span>,<span class="nm">0</span>,<span class="nm">0</span>,<span class="nm">1</span>);\n  <span class="kw">else</span>            <span class="fn">mtr</span>(<span class="nm">0</span>,<span class="nm">0</span>,<span class="nm">0</span>,<span class="nm">0</span>);\n  delay(<span class="nm">50</span>);\n}'},
  {id:'temp',n:'Temperature Monitor + Alarm',i:'🌡️',d:'easy',desc:'DHT22 reads temp/humidity. LCD shows values. Buzzer alarms at >35°C.',comps:['arduino','breadboard','dht22','lcd16','buzzer_p','r10k','led_r','bat5v'],
   steps:['DHT22: VCC→5V, DATA→D4 (10kΩ pull-up), GND→GND','LCD I2C: SDA→A4, SCL→A5','Buzzer→D8. Red LED→D5','Install: DHT by Adafruit, LiquidCrystal_I2C libraries'],
   sim:['[BOOT] DHT22 OK LCD at 0x27','[READ] 28.4°C 63%','[READ] 36.1°C → ALARM!','[BZR] 1000Hz ON'],
   code:'<span class="cm">// Temp Monitor — Giant Tech Academy</span>\n<span class="kw">#include</span> <span class="st">"DHT.h"</span>\n<span class="kw">#include</span> <span class="st">&lt;LiquidCrystal_I2C.h&gt;</span>\nDHT dht(<span class="nm">4</span>,DHT22);\nLiquidCrystal_I2C lcd(<span class="nm">0x27</span>,<span class="nm">16</span>,<span class="nm">2</span>);\n<span class="kw">void</span> <span class="fn">setup</span>(){dht.<span class="fn">begin</span>();lcd.<span class="fn">init</span>();lcd.<span class="fn">backlight</span>();pinMode(<span class="nm">8</span>,OUTPUT);}\n<span class="kw">void</span> <span class="fn">loop</span>(){\n  <span class="kw">float</span> t=dht.<span class="fn">readTemperature</span>(),h=dht.<span class="fn">readHumidity</span>();\n  lcd.<span class="fn">clear</span>();lcd.<span class="fn">print</span>(<span class="st">"Temp:"</span>);lcd.<span class="fn">print</span>(t);\n  lcd.<span class="fn">setCursor</span>(<span class="nm">0</span>,<span class="nm">1</span>);lcd.<span class="fn">print</span>(<span class="st">"Humi:"</span>);lcd.<span class="fn">print</span>(h);\n  <span class="kw">if</span>(t><span class="nm">35</span>)tone(<span class="nm">8</span>,<span class="nm">1000</span>,<span class="nm">500</span>);\n  delay(<span class="nm">2000</span>);\n}'},
  {id:'gas',n:'Gas / Smoke Alarm',i:'💨',d:'med',desc:'MQ-2 detects gas/smoke. Triggers buzzer, relay to cut supply.',comps:['arduino','breadboard','mq2','lcd16','relay1','buzzer_p','led_r','led_g','r220','bat5v'],
   steps:['MQ-2: VCC→5V, GND→GND, AOUT→A0 (60s warmup!)','LCD: SDA→A4, SCL→A5','Relay: IN→D7. Buzzer→D8','Set ALARM=400 (calibrate in fresh air)'],
   sim:['[BOOT] Warming up 60s...','[MQ2] 120 clean air','[MQ2] 520 → ALARM!','[RELAY] Valve SHUT','[BZR] 2500Hz ON'],
   code:'<span class="cm">// Gas Alarm — Giant Tech Academy</span>\n<span class="kw">#include</span> <span class="st">&lt;LiquidCrystal_I2C.h&gt;</span>\nLiquidCrystal_I2C lcd(<span class="nm">0x27</span>,<span class="nm">16</span>,<span class="nm">2</span>);\n<span class="kw">const int</span> ALARM=<span class="nm">400</span>;\n<span class="kw">void</span> <span class="fn">setup</span>(){lcd.<span class="fn">init</span>();lcd.<span class="fn">backlight</span>();for(int p:{5,7,8})pinMode(p,OUTPUT);lcd.<span class="fn">print</span>(<span class="st">"Warming..."</span>);delay(<span class="nm">60000</span>);lcd.<span class="fn">clear</span>();}\n<span class="kw">void</span> <span class="fn">loop</span>(){\n  <span class="kw">int</span> g=analogRead(A0);\n  <span class="kw">bool</span> d=(g>ALARM);\n  lcd.<span class="fn">clear</span>();lcd.<span class="fn">print</span>(<span class="st">"Gas:"</span>);lcd.<span class="fn">print</span>(g);\n  lcd.<span class="fn">setCursor</span>(<span class="nm">0</span>,<span class="nm">1</span>);lcd.<span class="fn">print</span>(d?<span class="st">"!! ALARM !!"</span>:<span class="st">"SAFE");\n  digitalWrite(<span class="nm">7</span>,d);if(d)tone(<span class="nm">8</span>,<span class="nm">2500</span>);else noTone(<span class="nm">8</span>);\n  delay(<span class="nm">500</span>);\n}'},
  {id:'plant',n:'Smart Plant Watering',i:'🌱',d:'med',desc:'Soil sensor triggers relay pump when dry. OLED shows moisture.',comps:['arduino','breadboard','soil','relay1','pump','oled','led_g','led_r','bat9v'],
   steps:['Soil: VCC→5V, AOUT→A0, GND→GND','Relay: IN→D7. Pump on COM+NO','OLED: SDA→A4, SCL→A5','Calibrate DRY threshold (600 typical)'],
   sim:['[BOOT] Watering system','[READ] Soil:380 WET → Pump OFF','[READ] Soil:680 DRY → Pump ON','[RELAY] HIGH running','[READ] Soil:350 WET → Pump OFF'],
   code:'<span class="cm">// Smart Watering — Giant Tech Academy</span>\n<span class="kw">#include</span> <span class="st">&lt;Adafruit_SSD1306.h&gt;</span>\nAdafruit_SSD1306 disp(<span class="nm">128</span>,<span class="nm">64</span>,&Wire);\n<span class="kw">const int</span> DRY=<span class="nm">600</span>;\n<span class="kw">void</span> <span class="fn">setup</span>(){disp.<span class="fn">begin</span>(SSD1306_SWITCHCAPVCC,<span class="nm">0x3C</span>);for(int p:{4,5,7})pinMode(p,OUTPUT);}\n<span class="kw">void</span> <span class="fn">loop</span>(){\n  <span class="kw">int</span> m=analogRead(A0);\n  <span class="kw">bool</span> dry=(m>DRY);\n  disp.<span class="fn">clearDisplay</span>();disp.<span class="fn">setCursor</span>(<span class="nm">0</span>,<span class="nm">0</span>);\n  disp.<span class="fn">print</span>(dry?<span class="st">"DRY-Pumping!"</span>:<span class="st">"Moist-OK"</span>);disp.<span class="fn">display</span>();\n  digitalWrite(<span class="nm">7</span>,dry);digitalWrite(<span class="nm">5</span>,dry);digitalWrite(<span class="nm">4</span>,!dry);\n  delay(<span class="nm">3000</span>);\n}'},
  {id:'security',n:'PIR Security Alarm',i:'🚨',d:'med',desc:'PIR motion triggers buzzer and RGB LED. Button arms/disarms.',comps:['arduino','breadboard','pir','buzzer_p','led_rgb','btn','r220','r220','r220','bat5v'],
   steps:['PIR: VCC→5V, GND→GND, OUT→D2','RGB: R→220Ω→D9, G→220Ω→D10, B→220Ω→D11, GND','Buzzer→D8. Button→D3 (INPUT_PULLUP)','System arms 5s after power-on (blue countdown)'],
   sim:['[BOOT] Arming 5s...','[ARMED] Green LED','[PIR] MOTION!','[LED] Red flash','[BZR] 2kHz alarm','[BTN] Disarmed'],
   code:'<span class="cm">// Security — Giant Tech Academy</span>\n<span class="kw">#define</span> PIR 2\n<span class="kw">#define</span> BTN 3\n<span class="kw">int</span> R=9,G=10,B=11;\n<span class="kw">bool</span> armed=<span class="kw">false</span>,last=HIGH;\n<span class="kw">void</span> <span class="fn">rgb</span>(<span class="kw">int</span> r,<span class="kw">int</span> g,<span class="kw">int</span> b){analogWrite(R,r);analogWrite(G,g);analogWrite(B,b);}\n<span class="kw">void</span> <span class="fn">setup</span>(){pinMode(PIR,INPUT);pinMode(BTN,INPUT_PULLUP);pinMode(<span class="nm">8</span>,OUTPUT);for(int p:{R,G,B})pinMode(p,OUTPUT);<span class="fn">rgb</span>(<span class="nm">0</span>,<span class="nm">0</span>,<span class="nm">200</span>);delay(<span class="nm">5000</span>);armed=<span class="kw">true</span>;<span class="fn">rgb</span>(<span class="nm">0</span>,<span class="nm">200</span>,<span class="nm">0</span>);}\n<span class="kw">void</span> <span class="fn">loop</span>(){<span class="kw">bool</span> btn=digitalRead(BTN);<span class="kw">if</span>(last==HIGH&&btn==LOW){armed=!armed;noTone(<span class="nm">8</span>);<span class="fn">rgb</span>(<span class="nm">0</span>,armed?<span class="nm">200</span>:<span class="nm">0</span>,<span class="nm">0</span>);delay(<span class="nm">300</span>);}last=btn;<span class="kw">if</span>(armed&&digitalRead(PIR)){<span class="fn">rgb</span>(<span class="nm">255</span>,<span class="nm">0</span>,<span class="nm">0</span>);tone(<span class="nm">8</span>,<span class="nm">2000</span>);}delay(<span class="nm">100</span>);}'},
  {id:'weather',n:'Weather Station',i:'⛅',d:'med',desc:'BMP280 + DHT22 feed LCD 20x4 with temp/pressure/humidity.',comps:['arduino','breadboard','bmp280','dht22','lcd20','r10k','led_b','bat5v'],
   steps:['BMP280: VCC→3.3V, SDA→A4, SCL→A5','DHT22: VCC→5V, DATA→D4 (10kΩ pull-up)','LCD 20x4: SDA→A4, SCL→A5 (shared I2C)','Install: Adafruit BMP280, DHT, LiquidCrystal_I2C'],
   sim:['[BOOT] Weather Station','[BMP] 29.2°C 1013.5hPa','[DHT] Humi: 63.8%','[LCD] Dashboard showing','[LOOP] Refresh 2s'],
   code:'<span class="cm">// Weather Station — Giant Tech Academy</span>\n<span class="kw">#include</span> <span class="st">&lt;Adafruit_BMP280.h&gt;</span>\n<span class="kw">#include</span> <span class="st">"DHT.h"</span>\n<span class="kw">#include</span> <span class="st">&lt;LiquidCrystal_I2C.h&gt;</span>\nAdafruit_BMP280 bmp;DHT dht(<span class="nm">4</span>,DHT22);\nLiquidCrystal_I2C lcd(<span class="nm">0x27</span>,<span class="nm">20</span>,<span class="nm">4</span>);\n<span class="kw">void</span> <span class="fn">setup</span>(){bmp.<span class="fn">begin</span>();dht.<span class="fn">begin</span>();lcd.<span class="fn">init</span>();lcd.<span class="fn">backlight</span>();}\n<span class="kw">void</span> <span class="fn">loop</span>(){\n  <span class="kw">float</span> t=bmp.<span class="fn">readTemperature</span>(),p=bmp.<span class="fn">readPressure</span>()/<span class="nm">100.0</span>,h=dht.<span class="fn">readHumidity</span>();\n  lcd.<span class="fn">clear</span>();lcd.<span class="fn">setCursor</span>(<span class="nm">0</span>,<span class="nm">1</span>);lcd.<span class="fn">print</span>(<span class="st">"Temp:"</span>);lcd.<span class="fn">print</span>(t);\n  lcd.<span class="fn">setCursor</span>(<span class="nm">0</span>,<span class="nm">2</span>);lcd.<span class="fn">print</span>(<span class="st">"Pres:"</span>);lcd.<span class="fn">print</span>(p);\n  lcd.<span class="fn">setCursor</span>(<span class="nm">0</span>,<span class="nm">3</span>);lcd.<span class="fn">print</span>(<span class="st">"Humi:"</span>);lcd.<span class="fn">print</span>(h);\n  delay(<span class="nm">2000</span>);\n}'},
  {id:'countdown',n:'Digital Countdown Timer',i:'⏱️',d:'easy',desc:'TM1637 counts down from 60s. Button start/reset. Buzzer at 0.',comps:['arduino','breadboard','tm1637','btn','btn','buzzer_p','led_r','r220','bat5v'],
   steps:['TM1637: CLK→D2, DIO→D3','Start→D4, Reset→D5 (INPUT_PULLUP)','Red LED→D6. Buzzer→D7','Install TM1637Display library by Avishorp'],
   sim:['[BOOT] Timer 01:00','[BTN] Start!','[DISP] 00:59...','[DISP] 00:10 LED blinking','[DISP] 00:00 ALARM!'],
   code:'<span class="cm">// Timer — Giant Tech Academy</span>\n<span class="kw">#include</span> <span class="st">&lt;TM1637Display.h&gt;</span>\nTM1637Display disp(<span class="nm">2</span>,<span class="nm">3</span>);\n<span class="kw">int</span> t=<span class="nm">60</span>;<span class="kw">bool</span> run=<span class="kw">false</span>;\n<span class="kw">void</span> <span class="fn">show</span>(<span class="kw">int</span> s){disp.<span class="fn">showNumberDecEx</span>(s/<span class="nm">60</span>*<span class="nm">100</span>+s%<span class="nm">60</span>,<span class="nm">0x40</span>,<span class="kw">true</span>);}\n<span class="kw">void</span> <span class="fn">setup</span>(){disp.<span class="fn">setBrightness</span>(<span class="nm">7</span>);for(int p:{4,5})pinMode(p,INPUT_PULLUP);for(int p:{6,7})pinMode(p,OUTPUT);<span class="fn">show</span>(t);}\n<span class="kw">void</span> <span class="fn">loop</span>(){\n  <span class="kw">if</span>(!digitalRead(<span class="nm">4</span>)){run=!run;delay(<span class="nm">300</span>);}\n  <span class="kw">if</span>(!digitalRead(<span class="nm">5</span>)){run=<span class="kw">false</span>;t=<span class="nm">60</span>;<span class="fn">show</span>(t);delay(<span class="nm">300</span>);}\n  <span class="kw">if</span>(run&&t>0){<span class="fn">show</span>(t);<span class="kw">if</span>(t<=<span class="nm">10</span>){digitalWrite(<span class="nm">6</span>,!digitalRead(<span class="nm">6</span>));tone(<span class="nm">7</span>,<span class="nm">800</span>,<span class="nm">80</span>);}t--;delay(<span class="nm">1000</span>);}\n  <span class="kw">else if</span>(run&&t==<span class="nm">0</span>){run=<span class="kw">false</span>;tone(<span class="nm">7</span>,<span class="nm">2000</span>,<span class="nm">2000</span>);digitalWrite(<span class="nm">6</span>,HIGH);}\n}'},
  {id:'rfid',n:'RFID Door Lock',i:'🔐',d:'hard',desc:'Scan RFID card to unlock servo latch. Wrong card triggers alarm.',comps:['arduino','breadboard','rfid','servo_sg90','led_g','led_r','buzzer_p','r220','r220','bat5v'],
   steps:['RC522: SDA→D10, SCK→D13, MOSI→D11, MISO→D12, RST→D9, 3.3V, GND','Servo: SIG→D6 (0°=locked 90°=open)','Green→D4, Red→D5, Buzzer→D7','Install MFRC522 library. Scan card to get UID, add to code'],
   sim:['[BOOT] RFID ready locked','[CARD] AB CD EF 12 → MATCH','[UNLOCK] Servo 90° Green ON','[CARD] Unknown → DENIED','[BZR] Alarm 300Hz'],
   code:'<span class="cm">// RFID Lock — Giant Tech Academy</span>\n<span class="kw">#include</span> <span class="st">&lt;MFRC522.h&gt;</span>\n<span class="kw">#include</span> <span class="st">&lt;Servo.h&gt;</span>\nMFRC522 rfid(<span class="nm">10</span>,<span class="nm">9</span>);Servo lk;\nString auth=<span class="st">"AB CD EF 12"</span>;\n<span class="kw">bool</span> locked=<span class="kw">true</span>;\n<span class="kw">void</span> <span class="fn">setup</span>(){SPI.<span class="fn">begin</span>();rfid.<span class="fn">PCD_Init</span>();lk.<span class="fn">attach</span>(<span class="nm">6</span>);lk.<span class="fn">write</span>(<span class="nm">0</span>);for(int p:{4,5,7})pinMode(p,OUTPUT);digitalWrite(<span class="nm">5</span>,HIGH);Serial.<span class="fn">begin</span>(<span class="nm">9600</span>);}\n<span class="kw">void</span> <span class="fn">loop</span>(){<span class="kw">if</span>(!rfid.<span class="fn">PICC_IsNewCardPresent</span>()|!rfid.<span class="fn">PICC_ReadCardSerial</span>())<span class="kw">return</span>;String uid="";<span class="kw">for</span>(<span class="kw">int</span> i=<span class="nm">0</span>;i<rfid.uid.size;i++)uid+=String(rfid.uid.uidByte[i],HEX)+" ";uid.trim();uid.toUpperCase();<span class="kw">if</span>(uid==auth){locked=!locked;lk.<span class="fn">write</span>(locked?<span class="nm">0</span>:<span class="nm">90</span>);digitalWrite(<span class="nm">4</span>,!locked);digitalWrite(<span class="nm">5</span>,locked);tone(<span class="nm">7</span>,<span class="nm">1000</span>,<span class="nm">200</span>);}else tone(<span class="nm">7</span>,<span class="nm">300</span>,<span class="nm">800</span>);}'},
  {id:'btcar',n:'Bluetooth Remote Car',i:'📱',d:'hard',desc:'Control robot car from phone via HC-05 Bluetooth. F/B/L/R/S commands.',comps:['arduino','breadboard','hc05','l298n','dc_motor','dc_motor','bat9v','r1k','r10k'],
   steps:['HC-05: TX→D0, RX→voltage divider (1kΩ+10kΩ to 3.3V level)','L298N: IN1→D5,IN2→D6 (left), IN3→D7,IN4→D8 (right)','Pair phone with HC-05 PIN: 1234','Install "Bluetooth RC Controller" app'],
   sim:['[BOOT] BT Car ready','[CMD] F → FORWARD','[CMD] L → TURN LEFT','[CMD] R → TURN RIGHT','[CMD] S → STOP','[CMD] B → REVERSE'],
   code:'<span class="cm">// BT Car — Giant Tech Academy</span>\n<span class="kw">void</span> <span class="fn">mtr</span>(<span class="kw">int</span> a,<span class="kw">int</span> b,<span class="kw">int</span> c,<span class="kw">int</span> d){digitalWrite(<span class="nm">5</span>,a);digitalWrite(<span class="nm">6</span>,b);digitalWrite(<span class="nm">7</span>,c);digitalWrite(<span class="nm">8</span>,d);}\n<span class="kw">void</span> <span class="fn">setup</span>(){<span class="kw">for</span>(<span class="kw">int</span> p:{5,6,7,8})pinMode(p,OUTPUT);Serial.<span class="fn">begin</span>(<span class="nm">9600</span>);}\n<span class="kw">void</span> <span class="fn">loop</span>(){\n  <span class="kw">if</span>(Serial.<span class="fn">available</span>()){\n    <span class="kw">char</span> c=Serial.<span class="fn">read</span>();\n    <span class="kw">if</span>(c==<span class="st">\'F\'</span>)<span class="fn">mtr</span>(<span class="nm">1</span>,<span class="nm">0</span>,<span class="nm">1</span>,<span class="nm">0</span>);\n    <span class="kw">else if</span>(c==<span class="st">\'B\'</span>)<span class="fn">mtr</span>(<span class="nm">0</span>,<span class="nm">1</span>,<span class="nm">0</span>,<span class="nm">1</span>);\n    <span class="kw">else if</span>(c==<span class="st">\'L\'</span>)<span class="fn">mtr</span>(<span class="nm">0</span>,<span class="nm">1</span>,<span class="nm">1</span>,<span class="nm">0</span>);\n    <span class="kw">else if</span>(c==<span class="st">\'R\'</span>)<span class="fn">mtr</span>(<span class="nm">1</span>,<span class="nm">0</span>,<span class="nm">0</span>,<span class="nm">1</span>);\n    <span class="kw">else if</span>(c==<span class="st">\'S\'</span>)<span class="fn">mtr</span>(<span class="nm">0</span>,<span class="nm">0</span>,<span class="nm">0</span>,<span class="nm">0</span>);\n  }\n}'},
  {id:'arm',n:'3-DOF Robotic Arm',i:'🦾',d:'hard',desc:'3 SG90 servos on base/shoulder/elbow controlled by 3 pots.',comps:['arduino','breadboard','servo_sg90','servo_sg90','servo_sg90','pot','pot','pot','c100u','bat5v'],
   steps:['Servos: base→D9, shoulder→D10, elbow→D11','All servo VCC → external 5V 2A supply!','100µF cap across servo 5V/GND','Pots: base→A0, shoulder→A1, elbow→A2'],
   sim:['[BOOT] Arm ready','[A0] 512 → Base:90°','[A1] 300 → Shldr:53°','[A2] 750 → Elbow:132°','[MOVE] Repositioning...'],
   code:'<span class="cm">// Robot Arm — Giant Tech Academy</span>\n<span class="kw">#include</span> <span class="st">&lt;Servo.h&gt;</span>\nServo base,shldr,elbow;\n<span class="kw">void</span> <span class="fn">setup</span>(){base.<span class="fn">attach</span>(<span class="nm">9</span>);shldr.<span class="fn">attach</span>(<span class="nm">10</span>);elbow.<span class="fn">attach</span>(<span class="nm">11</span>);Serial.<span class="fn">begin</span>(<span class="nm">9600</span>);}\n<span class="kw">void</span> <span class="fn">loop</span>(){\n  base.<span class="fn">write</span>(map(analogRead(A0),<span class="nm">0</span>,<span class="nm">1023</span>,<span class="nm">0</span>,<span class="nm">180</span>));\n  shldr.<span class="fn">write</span>(map(analogRead(A1),<span class="nm">0</span>,<span class="nm">1023</span>,<span class="nm">0</span>,<span class="nm">180</span>));\n  elbow.<span class="fn">write</span>(map(analogRead(A2),<span class="nm">0</span>,<span class="nm">1023</span>,<span class="nm">0</span>,<span class="nm">180</span>));\n  delay(<span class="nm">20</span>);\n}'},
  {id:'neopixel',n:'NeoPixel Rainbow Show',i:'🌈',d:'med',desc:'WS2812B ring creates rainbow animations using FastLED.',comps:['arduino','breadboard','neo','c100u','r220','bat5v'],
   steps:['NeoPixel: 5V→5V, GND→GND, DIN→220Ω→D6','100µF cap across 5V/GND at ring','Install FastLED library','NUM_LEDS=24 for ring — 5V 2A minimum!'],
   sim:['[BOOT] FastLED 24 LEDs','[ANIM] Rainbow sweep','[LED 0] Red H:0','[LED 12] Green H:85','[ANIM] Spinning 20ms/frame'],
   code:'<span class="cm">// NeoPixel Rainbow — Giant Tech Academy</span>\n<span class="kw">#include</span> <span class="st">&lt;FastLED.h&gt;</span>\n<span class="kw">#define</span> PIN 6\n<span class="kw">#define</span> NUM_LEDS 24\nCRGB leds[NUM_LEDS];\n<span class="kw">void</span> <span class="fn">setup</span>(){FastLED.<span class="fn">addLeds</span>&lt;WS2812B,PIN,GRB&gt;(leds,NUM_LEDS);FastLED.<span class="fn">setBrightness</span>(<span class="nm">60</span>);}\n<span class="kw">void</span> <span class="fn">loop</span>(){\n  <span class="kw">static uint8_t</span> hue=<span class="nm">0</span>;\n  <span class="kw">for</span>(<span class="kw">int</span> i=<span class="nm">0</span>;i<NUM_LEDS;i++) leds[i]=CHSV(hue+i*(<span class="nm">256</span>/NUM_LEDS),<span class="nm">255</span>,<span class="nm">255</span>);\n  FastLED.<span class="fn">show</span>();hue++;delay(<span class="nm">20</span>);\n}'},
  {id:'matrix',n:'8x8 LED Matrix Smiley',i:'⬛',d:'med',desc:'MAX7219 drives 8x8 matrix — smiley face and animations.',comps:['arduino','breadboard','maxled','r10k','bat5v'],
   steps:['MAX7219: DIN→D11, CS→D10, CLK→D13','Install LedControl library','8x8 bitmap patterns as byte arrays','Chain modules DOUT→DIN for wider display'],
   sim:['[BOOT] MAX7219 init CS:D10','[DISP] Smiley face','[ANIM] Frame 1 happy','[ANIM] Frame 2 wink','[LOOP] Animating'],
   code:'<span class="cm">// 8x8 Matrix — Giant Tech Academy</span>\n<span class="kw">#include</span> <span class="st">&lt;LedControl.h&gt;</span>\nLedControl lc=LedControl(<span class="nm">11</span>,<span class="nm">13</span>,<span class="nm">10</span>,<span class="nm">1</span>);\n<span class="kw">byte</span> smile[<span class="nm">8</span>]={B00111100,B01000010,B10100101,B10000001,B10100101,B10011001,B01000010,B00111100};\n<span class="kw">void</span> <span class="fn">setup</span>(){lc.<span class="fn">shutdown</span>(<span class="nm">0</span>,<span class="kw">false</span>);lc.<span class="fn">setIntensity</span>(<span class="nm">0</span>,<span class="nm">8</span>);lc.<span class="fn">clearDisplay</span>(<span class="nm">0</span>);}\n<span class="kw">void</span> <span class="fn">loop</span>(){<span class="kw">for</span>(<span class="kw">int</span> r=<span class="nm">0</span>;r<<span class="nm">8</span>;r++)lc.<span class="fn">setRow</span>(<span class="nm">0</span>,r,smile[r]);delay(<span class="nm">1000</span>);lc.<span class="fn">clearDisplay</span>(<span class="nm">0</span>);delay(<span class="nm">500</span>);}'},
  {id:'balance',n:'Self-Balancing Robot',i:'🤸',d:'hard',desc:'MPU-6050 + PID algorithm keeps 2-wheel robot upright. Advanced!',comps:['arduino','breadboard','mpu6050','l298n','dc_motor','dc_motor','bat9v','c100u'],
   steps:['MPU-6050: VCC→3.3V, SDA→A4, SCL→A5, INT→D2','L298N: ENA→D5(PWM), IN1/2→D6/7, ENB→D10(PWM), IN3/4→D8/9','Install MPU6050_tockn library','Start tuning: Kp=20, Ki=0, Kd=0 — increase Kp until wobble, add Kd'],
   sim:['[BOOT] MPU-6050 calibrated','[IMU] Pitch: +2.1° → nudge fwd','[BALANCED] Holding 0.2°','[DISTURBED] +9°!','[PID] Full correction fwd','[RECOVERED] 0.4°'],
   code:'<span class="cm">// Self-Balance — Giant Tech Academy</span>\n<span class="kw">#include</span> <span class="st">&lt;MPU6050_tockn.h&gt;</span>\n<span class="kw">#include</span> <span class="st">&lt;Wire.h&gt;</span>\nMPU6050 mpu(Wire);\n<span class="kw">float</span> Kp=<span class="nm">20</span>,Ki=<span class="nm">0.5</span>,Kd=<span class="nm">1.2</span>,err,prev,iterm;\n<span class="kw">void</span> <span class="fn">setup</span>(){Wire.<span class="fn">begin</span>();mpu.<span class="fn">begin</span>();mpu.<span class="fn">calcGyroOffsets</span>(<span class="kw">true</span>);for(int p:{5,6,7,8,9,10})pinMode(p,OUTPUT);}\n<span class="kw">void</span> <span class="fn">loop</span>(){mpu.<span class="fn">update</span>();err=-mpu.<span class="fn">getAngleX</span>();iterm+=err;<span class="kw">float</span> out=constrain(Kp*err+Ki*iterm+Kd*(err-prev),-<span class="nm">255</span>,<span class="nm">255</span>);prev=err;<span class="kw">if</span>(out>0){analogWrite(<span class="nm">5</span>,out);digitalWrite(<span class="nm">6</span>,HIGH);digitalWrite(<span class="nm">7</span>,LOW);}else{analogWrite(<span class="nm">5</span>,-out);digitalWrite(<span class="nm">6</span>,LOW);digitalWrite(<span class="nm">7</span>,HIGH);}delay(<span class="nm">10</span>);}'},
];

const GUIDE=[
  {t:'Plan your project',b:'Choose a project from the Projects tab — each has full step-by-step wiring instructions. Identify: power source, microcontroller, sensors/inputs, outputs, and drivers needed.'},
  {t:'Place the breadboard first',b:'Drag a breadboard onto the canvas. It is the foundation. The + rail connects to VCC, the - rail to GND. Components share connections via the numbered rows.'},
  {t:'Add power supply',b:'Arduino Uno runs on 7-12V (Vin) or 5V USB. LEDs/sensors use 5V from the Arduino 5V pin. Motors ALWAYS need their own separate power supply — never run motors from Arduino 5V!'},
  {t:'Add Arduino / microcontroller',b:'Connect battery to Arduino Vin+GND, then wire Arduino 5V and GND pins to your breadboard power rails. D-pins are digital, A0-A5 are analog inputs.'},
  {t:'Add resistors before LEDs',b:'LEDs always need a 220Ω resistor in series. Buttons need a 10kΩ pull-up or pull-down. Motor supplies need 100µF capacitors to smooth voltage spikes.'},
  {t:'Add sensors and outputs',b:'Sensors: VCC→5V, GND→GND, signal→Arduino pin. I2C devices (LCD, OLED, BMP280) share SDA→A4 and SCL→A5. Analog sensors connect to A0-A5. Digital to D2-D13.'},
  {t:'ALWAYS use a motor driver',b:'Never connect DC motors directly to Arduino — the board will be damaged! Always use L298N or TB6612. Wire the driver IN pins to Arduino, OUT pins to motors, and battery directly to driver VCC.'},
  {t:'Wire everything in Wire mode',b:'Click Wire button. Click a source port → click destination port. Green = output, red = input, purple = bidirectional. Click any wire to delete it. Colour: blue=signal, red=power, grey=GND.'},
  {t:'Validate and simulate',b:'Click Simulate Circuit. Fix all red errors. Yellow = tips. Green = valid. The simulation log shows what your circuit will do step by step — matches real hardware behaviour.'},
  {t:'Upload code to real Arduino',b:'Code tab → copy. Arduino IDE → File → New → Paste. Tools → Board → Arduino Uno. Tools → Port → select COM port. Click Upload (→). Open Serial Monitor at 9600 baud to see output.'},
];

// ── STATE ──
let placed=[],wires=[],nid=1,mode='select',selId=null;
let wFrom=null,mp={x:0,y:0},dragId=null,dragOff={x:0,y:0};
const cv=document.getElementById('cv'),cw=document.getElementById('cw');

function gp(e){const r=cw.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}

// ── PALETTE ──
function rpal(cat='all'){
  const el=document.getElementById('pal');el.innerHTML='';
  const cats=['board','power','brain','output','display','sensor','passive','motor','ic','comms'];
  const labels={board:'Prototyping Boards',power:'Power Supply',brain:'Microcontrollers',output:'Output Devices',display:'Displays',sensor:'Sensors & Inputs',passive:'Passives & ICs',motor:'Motors & Actuators',ic:'IC Drivers',comms:'Communication'};
  cats.forEach(ct=>{
    if(cat!=='all'&&cat!==ct)return;
    const cs=COMP.filter(c=>c.cat===ct);if(!cs.length)return;
    el.innerHTML+=\`<div class="clb">\${labels[ct]||ct}</div>\`;
    cs.forEach(c=>{
      const d=document.createElement('div');d.className='ci';d.draggable=true;
      d.innerHTML=\`<div class="cico" style="background:\${c.c}18">\${c.i}</div><div><div class="cn">\${c.l}</div><div class="cd">\${c.d}</div></div>\`;
      d.addEventListener('dragstart',e=>{e.dataTransfer.setData('cid',c.id);d.classList.add('dg');});
      d.addEventListener('dragend',()=>d.classList.remove('dg'));
      el.appendChild(d);
    });
  });
}

function fcat(cat,btn){
  document.querySelectorAll('#ctabs .tab').forEach(t=>t.classList.remove('on'));
  btn.classList.add('on');rpal(cat);
}

// ── DRAG & DROP ONTO CANVAS ──
cw.addEventListener('dragover',e=>e.preventDefault());
cw.addEventListener('drop',e=>{
  e.preventDefault();
  const cid=e.dataTransfer.getData('cid');
  const def=COMP.find(c=>c.id===cid);if(!def)return;
  const r=cw.getBoundingClientRect();
  placed.push({uid:nid++,defId:cid,def,x:e.clientX-r.left-def.w/2,y:e.clientY-r.top-def.h/2});
  rndr();val();ucc();
});

// ── MOUSE EVENTS ──
cv.addEventListener('mousemove',e=>{
  mp=gp(e);
  if(dragId!==null){const c=placed.find(p=>p.uid===dragId);if(c){c.x=mp.x-dragOff.x;c.y=mp.y-dragOff.y;rndr();}}
  if(wFrom&&mode==='wire')rndr();
});
cv.addEventListener('mouseup',()=>dragId=null);
cv.addEventListener('click',e=>{if(e.target===cv){selId=null;wFrom=null;rndr();cprop();}});

function hcdn(uid,e){
  if(mode==='select'){
    e.stopPropagation();selId=uid;
    const c=placed.find(p=>p.uid===uid);if(!c)return;
    dragOff={x:mp.x-c.x,y:mp.y-c.y};dragId=uid;
    rndr();sprop(uid);
  }
}

function hport(uid,pid,e){
  if(mode!=='wire')return;e.stopPropagation();
  if(!wFrom){wFrom={uid,pid};}
  else if(wFrom.uid!==uid){wires.push({from:wFrom,to:{uid,pid},id:nid++});wFrom=null;rndr();val();}
  else wFrom=null;
}

// ── TOOLBAR ACTIONS ──
function dw(wid){wires=wires.filter(w=>w.id!==wid);rndr();val();}
function ds(){if(!selId)return;placed=placed.filter(p=>p.uid!==selId);wires=wires.filter(w=>w.from.uid!==selId&&w.to.uid!==selId);selId=null;rndr();val();cprop();ucc();}
function ca2(){placed=[];wires=[];selId=null;wFrom=null;dragId=null;rndr();val();cprop();ucc();document.getElementById('sout').style.display='none';}
function dupSel(){const c=placed.find(p=>p.uid===selId);if(!c)return;placed.push({...c,uid:nid++,x:c.x+18,y:c.y+18});rndr();val();ucc();}
function rotSel(){const c=placed.find(p=>p.uid===selId);if(!c)return;[c.def.w,c.def.h]=[c.def.h,c.def.w];rndr();}
function ucc(){document.getElementById('cc').textContent=placed.length+' placed';}

function sm(m){
  mode=m;wFrom=null;
  document.getElementById('bs').classList.toggle('a',m==='select');
  document.getElementById('bw').classList.toggle('a',m==='wire');
  document.getElementById('mtag').textContent=m;
  document.getElementById('mtag').className='mt '+(m==='wire'?'mw':'ms');
}

// ── RENDER CANVAS ──
function rndr(){
  const W=cw.clientWidth||600,H=cw.clientHeight||480;
  let h=\`<rect width="\${W}" height="\${H}" fill="#F7F9FC"/>\`;
  for(let x=0;x<W;x+=24)h+=\`<line x1="\${x}" y1="0" x2="\${x}" y2="\${H}" stroke="#e2e8f0" stroke-width="0.5"/>\`;
  for(let y=0;y<H;y+=24)h+=\`<line x1="0" y1="\${y}" x2="\${W}" y2="\${y}" stroke="#e2e8f0" stroke-width="0.5"/>\`;

  // Draw wires
  wires.forEach(w=>{
    const fc=placed.find(p=>p.uid===w.from.uid),tc=placed.find(p=>p.uid===w.to.uid);if(!fc||!tc)return;
    const fp=fc.def.p.find(p=>p.id===w.from.pid),tp=tc.def.p.find(p=>p.id===w.to.pid);if(!fp||!tp)return;
    const fx=fc.x+fp.x*fc.def.w,fy=fc.y+fp.y*fc.def.h,tx=tc.x+tp.x*tc.def.w,ty=tc.y+tp.y*tc.def.h,mx=(fx+tx)/2;
    const col=(fp.id.includes('gnd')||tp.id.includes('gnd'))?'#888':(fp.id.includes('vcc')||fp.id==='v5'||fp.id==='v33')?'#EF4444':'#1A6BF0';
    h+=\`<path class="wire" d="M\${fx},\${fy} C\${mx},\${fy} \${mx},\${ty} \${tx},\${ty}" stroke="\${col}" onclick="dw(\${w.id})"/>\`;
  });

  // Wire preview while dragging
  if(wFrom&&mode==='wire'){
    const fc=placed.find(p=>p.uid===wFrom.uid);
    if(fc){const fp=fc.def.p.find(p=>p.id===wFrom.pid);if(fp){const fx=fc.x+fp.x*fc.def.w,fy=fc.y+fp.y*fc.def.h,mx=(fx+mp.x)/2;h+=\`<path class="wp" d="M\${fx},\${fy} C\${mx},\${fy} \${mx},\${mp.y} \${mp.x},\${mp.y}"/>\`;}}
  }

  // Draw components
  placed.forEach(c=>{
    const sel=c.uid===selId,cw2=c.def.w,ch=c.def.h;
    h+=\`<g class="cg\${sel?' sel':''}" transform="translate(\${Math.round(c.x)},\${Math.round(c.y)})" onmousedown="hcdn(\${c.uid},event)">\`;

    // Special breadboard rendering
    if(c.defId==='breadboard'){
      h+=\`<rect width="\${cw2}" height="\${ch}" rx="8" fill="#3B82F618" stroke="\${sel?'#1A6BF0':'#3B82F6'}" stroke-width="\${sel?2:1}"/>
      <rect x="3" y="\${ch*.12}" width="\${cw2-6}" height="\${ch*.13}" rx="3" fill="#3B82F628"/>
      <text x="\${cw2/2}" y="\${ch*.19}" text-anchor="middle" font-size="7" fill="#3B82F670">+ + + + + + + + + + + + + + + + + + + + + + + +</text>
      <rect x="3" y="\${ch*.55}" width="\${cw2-6}" height="\${ch*.38}" rx="3" fill="#3B82F618"/>\`;
      for(let i=0;i<11;i++)for(let j=0;j<3;j++)h+=\`<circle cx="\${9+i*19}" cy="\${ch*.62+j*6}" r="1.8" fill="#3B82F640"/>\`;
      h+=\`<text x="\${cw2/2}" y="\${ch*.88}" text-anchor="middle" font-size="8" fill="#64748b">Breadboard 830pt</text>\`;
    } else if(c.defId==='bb_mini'){
      h+=\`<rect class="b" width="\${cw2}" height="\${ch}" rx="7" fill="\${c.def.c}15" stroke="\${sel?'#1A6BF0':c.def.c}" stroke-width="\${sel?2:1}"/>\`;
      for(let i=0;i<5;i++)for(let j=0;j<3;j++)h+=\`<circle cx="\${14+i*22}" cy="\${ch*.5+j*5}" r="1.5" fill="\${c.def.c}50"/>\`;
      h+=\`<text x="\${cw2/2}" y="\${ch*.84}" text-anchor="middle" font-size="8" fill="#64748b">Mini BB 170pt</text>\`;
    } else {
      h+=\`<rect class="b" width="\${cw2}" height="\${ch}" rx="7" fill="\${c.def.c}15" stroke="\${sel?'#1A6BF0':c.def.c}" stroke-width="\${sel?2:1}"/>
      <text x="\${cw2/2}" y="\${ch*.4}" text-anchor="middle" font-size="15" dominant-baseline="middle">\${c.def.i}</text>
      <text x="\${cw2/2}" y="\${ch*.76}" text-anchor="middle" font-size="8" fill="#64748b">\${c.def.l}</text>\`;
    }

    // Draw ports
    c.def.p.forEach(p=>{
      const px=p.x*cw2,py=p.y*ch;
      const isA=wFrom&&wFrom.uid===c.uid&&wFrom.pid===p.id;
      const pcol=isA?'#1A6BF0':p.t==='out'?'#00C48C':p.t==='io'?'#8B5CF6':'#EF4444';
      const la=p.x>.55?'start':'end',lx=px+(p.x>.55?7:-7);
      h+=\`<g class="pg" onclick="hport(\${c.uid},'\${p.id}',event)">
        <circle cx="\${px}" cy="\${py}" r="\${isA?7:5}" fill="\${pcol}" stroke="#fff" stroke-width="1.5"/>
        <text x="\${lx}" y="\${py}" dominant-baseline="middle" text-anchor="\${la}" font-size="7" fill="#64748b">\${p.l}</text>
      </g>\`;
    });
    h+=\`</g>\`;
  });
  cv.innerHTML=h;
}

// ── VALIDATION ──
function val(){
  const msgs=[];let ok=false;
  const ids=new Set(placed.map(p=>p.defId));
  const hasP=ids.has('bat9v')||ids.has('bat5v')||ids.has('lipo')||ids.has('solar')||ids.has('psu');
  const hasA=ids.has('arduino')||ids.has('nano')||ids.has('mega')||ids.has('esp32')||ids.has('attiny');
  const hasMot=[...ids].some(i=>['dc_motor','gear_motor','enc_motor','stepper','stepper_nema','bldc'].includes(i));
  const hasDrv=[...ids].some(i=>['l298n','tb6612','uln2003','a4988'].includes(i));
  const hasOut=[...ids].some(i=>['led_r','led_g','led_y','led_b','led_w','led_rgb','led_strip','buzzer_p','buzzer_a','speaker','relay1','relay4','fan','pump','laser','vibr','solenoid'].includes(i));
  const has555=ids.has('ne555');

  if(!placed.length){msgs.push({t:'i',m:'Drag components onto the canvas or load a project from the Projects tab.'});}
  else{
    if(!hasP)msgs.push({t:'w',m:'Add a power source (Battery, USB Power, Solar).'});
    if(!hasA&&!has555&&placed.length>2)msgs.push({t:'w',m:'Add a microcontroller (Arduino Uno recommended).'});
    if(hasMot&&!hasDrv)msgs.push({t:'e',m:'CRITICAL: Motors need a driver IC (L298N/TB6612) — connecting motors directly to Arduino WILL damage it!'});
    if(placed.length>2&&wires.length===0)msgs.push({t:'w',m:'Components are not wired. Switch to Wire mode and connect the ports.'});
    if(has555&&hasP){msgs.push({t:'ok',m:'555 timer detected — pure hardware circuit. No code needed!'});ok=true;}
    else if(hasP&&hasA&&hasOut&&wires.length>0){msgs.push({t:'ok',m:'Circuit looks valid — ready to simulate!'});ok=true;}
    else if(hasP&&hasA&&wires.length>0)msgs.push({t:'i',m:'Good start! Add an output component to complete the circuit.'});
  }
  document.getElementById('vmsgs').innerHTML=msgs.map(m=>\`<div class="vm v\${m.t}">\${{ok:'✓ ',w:'⚠ ',e:'✗ ',i:'ℹ '}[m.t]}\${m.m}</div>\`).join('');
  document.getElementById('rb').disabled=!ok;
  genCode();
}

// ── SIMULATION ──
function runSim(){
  const ids=new Set(placed.map(p=>p.defId));
  const proj=PROJ.find(p=>p.comps.slice(0,4).filter(c=>ids.has(c)).length>=2)||PROJ[0];
  const so=document.getElementById('sout');so.style.display='block';so.innerHTML='';
  let i=0;
  const iv=setInterval(()=>{
    if(i>=proj.sim.length){clearInterval(iv);return;}
    const l=proj.sim[i++];
    const cl=l.includes('ALARM')||l.includes('DENIED')||l.includes('STOP')||l.includes('DANGER')?'sl-err':l.includes('BOOT')||l.includes('LOOP')||l.includes('POWER')?'sl-inf':l.includes('DRY')||l.includes('HIGH')?'sl-w':'sl-ok';
    so.innerHTML+=\`<div class="\${cl}">\${l}</div>\`;
    so.scrollTop=so.scrollHeight;
  },110);
}

// ── CODE GENERATION ──
function genCode(){
  const ids=new Set(placed.map(p=>p.defId));
  const match=PROJ.find(p=>p.comps.slice(0,5).filter(c=>ids.has(c)).length>=2);
  const co=document.getElementById('co');
  if(match)co.innerHTML=\`<div style="font-size:9px;font-weight:500;color:#64748b;margin-bottom:3px">Project: \${match.n}</div><div class="cblock">\${match.code}</div>\`;
  else if(placed.length)co.innerHTML=\`<div class="cblock"><span class="cm">// Custom Circuit — Giant Tech Academy</span>

<span class="kw">void</span> <span class="fn">setup</span>() {
  Serial.<span class="fn">begin</span>(<span class="nm">9600</span>);
  <span class="cm">// pinMode(2, OUTPUT);</span>
}
<span class="kw">void</span> <span class="fn">loop</span>() {
  <span class="cm">// Your logic here</span>
  delay(<span class="nm">100</span>);
}</div>\`;
  else co.innerHTML='<div style="text-align:center;padding:16px 0;color:#94a3b8;font-size:10px">Add components to generate code</div>';
}

// ── PROPERTIES PANEL ──
function sprop(uid){
  const c=placed.find(p=>p.uid===uid);if(!c)return;
  const cws=wires.filter(w=>w.from.uid===uid||w.to.uid===uid);
  document.getElementById('po').innerHTML=\`<div style="padding:6px">
    <div style="display:flex;align-items:center;gap:7px;margin-bottom:9px">
      <div style="width:28px;height:28px;border-radius:6px;background:\${c.def.c}18;display:flex;align-items:center;justify-content:center;font-size:14px">\${c.def.i}</div>
      <div><div style="font-size:12px;font-weight:500">\${c.def.l}</div><div style="font-size:9px;color:#94a3b8">\${c.def.cat}</div></div>
    </div>
    <div style="border:0.5px solid #e2e8f0;border-radius:8px;padding:6px 9px;margin-bottom:7px">
      \${[['ID','#'+uid],['Position',Math.round(c.x)+', '+Math.round(c.y)],['Wires',cws.length+' connected'],['Status',cws.length?'<span class="dt dok"></span>Wired':'<span class="dt dw"></span>Floating']].map(([l,v])=>\`<div class="pr"><span class="pl">\${l}</span><span class="pv">\${v}</span></div>\`).join('')}
    </div>
    <div style="font-size:9px;font-weight:500;color:#64748b;margin-bottom:3px">Ports</div>
    \${c.def.p.map(p=>{const con=wires.filter(w=>(w.from.uid===uid&&w.from.pid===p.id)||(w.to.uid===uid&&w.to.pid===p.id));return\`<div class="pr"><span class="pl">\${p.l} <span style="font-size:8px;color:#94a3b8">(\${p.t})</span></span><span class="pv"><span class="dt \${con.length?'dok':'dw'}"></span>\${con.length?'Wired':'Open'}</span></div>\`;}).join('')}
    <div style="margin-top:7px;font-size:10px;color:#64748b;line-height:1.5">\${c.def.d}</div>
    <button onclick="ds()" style="margin-top:8px;width:100%;padding:4px;border-radius:8px;border:0.5px solid #EF4444;background:#FEE2E2;color:#991B1B;font-size:10px;cursor:pointer">Remove component</button>
  </div>\`;
}
function cprop(){document.getElementById('po').innerHTML='<div style="padding:6px;text-align:center;padding:20px 0;color:#94a3b8;font-size:10px">Select a component</div>';}

// ── TAB SWITCHING ──
function sr(tab,btn){
  ['proj','guide','props','code'].forEach(t=>{document.getElementById('r-'+t).style.display=t===tab?'block':'none';});
  document.querySelectorAll('.col:last-child .tabs .tab').forEach(t=>t.classList.remove('on'));
  btn.classList.add('on');
}

// ── RENDER PROJECTS ──
function rProj(){
  const el=document.getElementById('r-proj');
  el.innerHTML=\`<div style="font-size:10px;color:#64748b;margin-bottom:6px">\${PROJ.length} guided projects — expand to see steps, then load</div>\`+
  PROJ.map(p=>\`
    <div class="pc">
      <div class="ph" onclick="tproj('\${p.id}')">
        <div class="pi" style="background:\${p.d==='easy'?'#E6FAF4':p.d==='med'?'#FEF3C7':'#FEE2E2'}">\${p.i}</div>
        <span class="pn">\${p.n}</span>
        <span class="pd \${p.d}">\${p.d}</span>
      </div>
      <div class="pb" id="pb-\${p.id}">
        <p style="margin-bottom:5px">\${p.desc}</p>
        <button class="lb" onclick="lp('\${p.id}')" style="margin-bottom:7px">Load onto canvas →</button>
        <div style="font-size:9px;font-weight:500;margin-bottom:3px">Wiring steps:</div>
        <ol>\${p.steps.map(s=>\`<li>\${s}</li>\`).join('')}</ol>
      </div>
    </div>\`).join('');
}

function tproj(id){document.getElementById('pb-'+id).classList.toggle('op');}

function lp(id){
  const proj=PROJ.find(p=>p.id===id);if(!proj)return;
  ca2();
  const cols=[22,175,355,515,355,515,175,22,515,650];
  const rows=[48,48,48,48,195,195,215,215,345,48];
  proj.comps.forEach((cid,i)=>{
    const def=COMP.find(c=>c.id===cid);if(!def)return;
    placed.push({uid:nid++,defId:cid,def,x:cols[i%10]||22+i*72,y:rows[i%10]||48+i*42});
  });
  rndr();val();ucc();
  document.getElementById('co').innerHTML=\`<div style="font-size:9px;font-weight:500;color:#64748b;margin-bottom:3px">\${proj.n}</div><div class="cblock">\${proj.code}</div>\`;
  sr('code',document.querySelectorAll('.col:last-child .tabs .tab')[3]);
  document.querySelectorAll('.col:last-child .tabs .tab').forEach((t,i)=>t.classList.toggle('on',i===3));
}

// ── RENDER GUIDE ──
function rGuide(){
  document.getElementById('r-guide').innerHTML=GUIDE.map((g,i)=>\`
    <div style="border:0.5px solid #e2e8f0;border-radius:8px;margin-bottom:5px;overflow:hidden">
      <div style="display:flex;align-items:center;gap:6px;padding:6px 8px;cursor:pointer;background:#F7F9FC" onclick="this.nextElementSibling.style.display=this.nextElementSibling.style.display==='none'?'block':'none'">
        <span style="width:16px;height:16px;border-radius:50%;font-size:9px;font-weight:500;display:flex;align-items:center;justify-content:center;flex-shrink:0;background:\${i<3?'#1A6BF0':'#e2e8f0'};color:\${i<3?'#fff':'#64748b'}">\${i+1}</span>
        <span style="font-size:11px;font-weight:500;flex:1">\${g.t}</span>
        <span style="font-size:10px;color:#94a3b8">▸</span>
      </div>
      <div style="display:\${i===0?'block':'none'};padding:8px;border-top:0.5px solid #e2e8f0;font-size:10px;color:#64748b;line-height:1.65">\${g.b}</div>
    </div>\`).join('');
}

// ── LOAD EXAMPLE ──
function loadEx(){
  ca2();
  const defs={arduino:COMP.find(c=>c.id==='arduino'),bb:COMP.find(c=>c.id==='breadboard'),us:COMP.find(c=>c.id==='hcsr04'),drv:COMP.find(c=>c.id==='l298n'),mot:COMP.find(c=>c.id==='dc_motor'),bat:COMP.find(c=>c.id==='bat9v')};
  placed=[
    {uid:nid++,defId:'bat9v',def:defs.bat,x:18,y:52},
    {uid:nid++,defId:'breadboard',def:defs.bb,x:112,y:215},
    {uid:nid++,defId:'arduino',def:defs.arduino,x:175,y:48},
    {uid:nid++,defId:'hcsr04',def:defs.us,x:388,y:218},
    {uid:nid++,defId:'l298n',def:defs.drv,x:394,y:48},
    {uid:nid++,defId:'dc_motor',def:defs.mot,x:568,y:28},
    {uid:nid++,defId:'dc_motor',def:defs.mot,x:568,y:136},
  ];
  const [bat,,ard,us,drv,ml,mr]=placed;
  wires=[
    {id:nid++,from:{uid:bat.uid,pid:'vcc'},to:{uid:ard.uid,pid:'5v'}},
    {id:nid++,from:{uid:bat.uid,pid:'gnd'},to:{uid:ard.uid,pid:'gnd'}},
    {id:nid++,from:{uid:ard.uid,pid:'d2'},to:{uid:us.uid,pid:'trig'}},
    {id:nid++,from:{uid:ard.uid,pid:'d3'},to:{uid:us.uid,pid:'echo'}},
    {id:nid++,from:{uid:ard.uid,pid:'d5'},to:{uid:drv.uid,pid:'in1'}},
    {id:nid++,from:{uid:ard.uid,pid:'d6'},to:{uid:drv.uid,pid:'in2'}},
    {id:nid++,from:{uid:drv.uid,pid:'out1'},to:{uid:ml.uid,pid:'p'}},
    {id:nid++,from:{uid:drv.uid,pid:'out2'},to:{uid:mr.uid,pid:'p'}},
  ];
  rndr();val();ucc();
}

// ── INIT ──
rpal();rProj();rGuide();rndr();val();
</script>
`
}
