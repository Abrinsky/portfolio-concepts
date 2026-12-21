// Inline symbols inherit the current palette, including on local file URLs.
document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<defs><pattern id="dots" patternUnits="userSpaceOnUse" width="3" height="3">
<circle cx="1" cy="1" r=".63" fill="var(--line)"/></pattern><pattern id="lines" patternUnits="userSpaceOnUse" width="3" height="3">
<path d="M-1 1L1 -1 M0 3L3 0 M2 4L4 2" stroke="var(--line)" stroke-width=".78"/></pattern><pattern id="grid" patternUnits="userSpaceOnUse" width="16" height="16">
<circle cx="1" cy="1" r=".83" fill="var(--guide)" opacity=".37"/></pattern><radialGradient id="fade"><stop offset="40%" stop-color="white"/><stop offset="100%" stop-color="black"/></radialGradient><mask id="soft">
<ellipse rx="330" ry="287" cx="310" cy="270" fill="url(#fade)"/></mask></defs>
<symbol id="art-assembly" viewBox="0 0 620 560" stroke-linejoin="round" stroke-linecap="round">
<g mask="url(#soft)">
<rect x="0" y="0" width="620" height="560" rx="0" fill="url(#grid)" stroke="var(--line)" stroke-width="0"/></g>
<g transform="translate(326 0)">
<g transform="matrix(.866 .46 -.866 .46 0 456)">
<rect x="-106" y="-106" width="212" height="212" rx="12" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/></g></g>
<g transform="translate(310 10)">
<polyline points="-254,-68.35 254,201.39" stroke-dasharray="9 4 2 4" fill="none" stroke="var(--guide)" stroke-width="0.65"/>
<polyline points="-254,201.39 254,-68.35" stroke-dasharray="9 4 2 4" fill="none" stroke="var(--guide)" stroke-width="0.65"/>
<polyline points="-254,104.61 254,374.35" stroke-dasharray="9 4 2 4" fill="none" stroke="var(--guide)" stroke-width="0.65"/>
<polyline points="-254,374.35 254,104.61" stroke-dasharray="9 4 2 4" fill="none" stroke="var(--guide)" stroke-width="0.65"/>
<polyline points="-241,22.03 241,277.97" stroke-dasharray="10 4 2 4" fill="none" stroke="var(--guide)" stroke-width="0.65"/>
<polyline points="-241,277.97 241,22.03" stroke-dasharray="10 4 2 4" fill="none" stroke="var(--guide)" stroke-width="0.65"/>
<polyline points="-241,158.03 241,413.97" stroke-dasharray="10 4 2 4" fill="none" stroke="var(--guide)" stroke-width="0.65"/>
<polyline points="-241,413.97 241,158.03" stroke-dasharray="10 4 2 4" fill="none" stroke="var(--guide)" stroke-width="0.65"/>
<polyline points="-241,280.03 241,535.97" stroke-dasharray="10 4 2 4" fill="none" stroke="var(--guide)" stroke-width="0.65"/>
<polyline points="-241,535.97 241,280.03" stroke-dasharray="10 4 2 4" fill="none" stroke="var(--guide)" stroke-width="0.65"/>
<polyline points="0,3 0,549" stroke-dasharray="9 5 2 5" fill="none" stroke="var(--line)" stroke-width="0.8"/>
<polyline points="-163,97 -163,425" stroke-dasharray="4 4" fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="0,11 0,339" stroke-dasharray="4 4" fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="163,97 163,425" stroke-dasharray="4 4" fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="0,183 0,511" stroke-dasharray="4 4" fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polygon points="181.86,420.4 181.86,429.6 181.86,443.6 181.86,434.4" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="181.86,420.4 181.86,429.6 181.86,443.6 181.86,434.4" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="181.86,429.6 8.66,521.6 8.66,535.6 181.86,443.6" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="181.86,429.6 8.66,521.6 8.66,535.6 181.86,443.6" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="8.66,521.6 -8.66,521.6 -8.66,535.6 8.66,535.6" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="8.66,521.6 -8.66,521.6 -8.66,535.6 8.66,535.6" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-8.66,521.6 -181.86,429.6 -181.86,443.6 -8.66,535.6" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-8.66,521.6 -181.86,429.6 -181.86,443.6 -8.66,535.6" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-181.86,429.6 -181.86,420.4 -181.86,434.4 -181.86,443.6" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-181.86,429.6 -181.86,420.4 -181.86,434.4 -181.86,443.6" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 425)">
<polygon points="-100,-110 100,-110 110,-100 110,100 100,110 -100,110 -110,100 -110,-100" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-166.27,394.76 5.2,303.68 5.2,336.68 -166.27,427.76" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-170.6,392.46 -166.27,394.76 -166.27,427.76 -170.6,425.46" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="-98,-99 -93,-99 -93,99 -98,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-156.75,399.82 14.72,308.74 14.72,341.74 -156.75,432.82" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-161.08,397.52 -156.75,399.82 -156.75,432.82 -161.08,430.52" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="-87,-99 -82,-99 -82,99 -87,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-147.22,404.88 24.25,313.8 24.25,346.8 -147.22,437.88" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-151.55,402.58 -147.22,404.88 -147.22,437.88 -151.55,435.58" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="-76,-99 -71,-99 -71,99 -76,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-137.69,409.94 33.78,318.86 33.78,351.86 -137.69,442.94" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-142.02,407.64 -137.69,409.94 -137.69,442.94 -142.02,440.64" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="-65,-99 -60,-99 -60,99 -65,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-128.17,415 43.3,323.92 43.3,356.92 -128.17,448" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-132.5,412.7 -128.17,415 -128.17,448 -132.5,445.7" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="-54,-99 -49,-99 -49,99 -54,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-118.64,420.06 52.83,328.98 52.83,361.98 -118.64,453.06" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-122.97,417.76 -118.64,420.06 -118.64,453.06 -122.97,450.76" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="-43,-99 -38,-99 -38,99 -43,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-109.12,425.12 62.35,334.04 62.35,367.04 -109.12,458.12" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-113.45,422.82 -109.12,425.12 -109.12,458.12 -113.45,455.82" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="-32,-99 -27,-99 -27,99 -32,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-99.59,430.18 71.88,339.1 71.88,372.1 -99.59,463.18" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-103.92,427.88 -99.59,430.18 -99.59,463.18 -103.92,460.88" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="-21,-99 -16,-99 -16,99 -21,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-90.06,435.24 81.41,344.16 81.41,377.16 -90.06,468.24" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-94.39,432.94 -90.06,435.24 -90.06,468.24 -94.39,465.94" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="-10,-99 -5,-99 -5,99 -10,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-80.54,440.3 90.93,349.22 90.93,382.22 -80.54,473.3" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-84.87,438 -80.54,440.3 -80.54,473.3 -84.87,471" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="1,-99 6,-99 6,99 1,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-71.01,445.36 100.46,354.28 100.46,387.28 -71.01,478.36" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-75.34,443.06 -71.01,445.36 -71.01,478.36 -75.34,476.06" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="12,-99 17,-99 17,99 12,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-61.49,450.42 109.98,359.34 109.98,392.34 -61.49,483.42" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-65.82,448.12 -61.49,450.42 -61.49,483.42 -65.82,481.12" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="23,-99 28,-99 28,99 23,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-51.96,455.48 119.51,364.4 119.51,397.4 -51.96,488.48" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-56.29,453.18 -51.96,455.48 -51.96,488.48 -56.29,486.18" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="34,-99 39,-99 39,99 34,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-42.43,460.54 129.04,369.46 129.04,402.46 -42.43,493.54" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-46.76,458.24 -42.43,460.54 -42.43,493.54 -46.76,491.24" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="45,-99 50,-99 50,99 45,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-32.91,465.6 138.56,374.52 138.56,407.52 -32.91,498.6" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-37.24,463.3 -32.91,465.6 -32.91,498.6 -37.24,496.3" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="56,-99 61,-99 61,99 56,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-23.38,470.66 148.09,379.58 148.09,412.58 -23.38,503.66" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-27.71,468.36 -23.38,470.66 -23.38,503.66 -27.71,501.36" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="67,-99 72,-99 72,99 67,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-13.86,475.72 157.61,384.64 157.61,417.64 -13.86,508.72" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-18.19,473.42 -13.86,475.72 -13.86,508.72 -18.19,506.42" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="78,-99 83,-99 83,99 78,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="-4.33,480.78 167.14,389.7 167.14,422.7 -4.33,513.78" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="-8.66,478.48 -4.33,480.78 -4.33,513.78 -8.66,511.48" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="89,-99 94,-99 94,99 89,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 398)"></g>
<polygon points="5.2,485.84 176.67,394.76 176.67,427.76 5.2,518.84" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polygon points="0.87,483.54 5.2,485.84 5.2,518.84 0.87,516.54" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<g transform="matrix(.866 .46 -.866 .46 0 392)">
<polygon points="100,-99 105,-99 105,99 100,99" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g>
<polygon points="181.86,374.4 181.86,383.6 181.86,397.6 181.86,388.4" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="181.86,374.4 181.86,383.6 181.86,397.6 181.86,388.4" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="181.86,383.6 8.66,475.6 8.66,489.6 181.86,397.6" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="181.86,383.6 8.66,475.6 8.66,489.6 181.86,397.6" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="8.66,475.6 -8.66,475.6 -8.66,489.6 8.66,489.6" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="8.66,475.6 -8.66,475.6 -8.66,489.6 8.66,489.6" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-8.66,475.6 -181.86,383.6 -181.86,397.6 -8.66,489.6" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-8.66,475.6 -181.86,383.6 -181.86,397.6 -8.66,489.6" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-181.86,383.6 -181.86,374.4 -181.86,388.4 -181.86,397.6" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-181.86,383.6 -181.86,374.4 -181.86,388.4 -181.86,397.6" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 379)">
<polygon points="-100,-110 100,-110 110,-100 110,100 100,110 -100,110 -110,100 -110,-100" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 379)">
<rect x="-102" y="-102" width="204" height="204" rx="8" fill="none" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-69" y="-69" width="138" height="138" rx="8" fill="url(#dots)" stroke="var(--line)" stroke-width="1"/>
<rect x="-62" y="-62" width="124" height="124" rx="8" fill="var(--face)" stroke="var(--line)" stroke-width="1.5"/>
<g transform="rotate(0)">
<circle cx="94" cy="94" r="9" fill="var(--edge)" stroke="var(--line)" stroke-width="1"/>
<circle cx="94" cy="94" r="5" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<rect x="-65" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-55" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-45" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-35" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-25" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-15" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-5" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="5" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="15" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="25" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="35" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="45" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="55" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="65" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/></g>
<g transform="rotate(90)">
<circle cx="94" cy="94" r="9" fill="var(--edge)" stroke="var(--line)" stroke-width="1"/>
<circle cx="94" cy="94" r="5" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<rect x="-65" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-55" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-45" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-35" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-25" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-15" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-5" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="5" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="15" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="25" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="35" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="45" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="55" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="65" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/></g>
<g transform="rotate(180)">
<circle cx="94" cy="94" r="9" fill="var(--edge)" stroke="var(--line)" stroke-width="1"/>
<circle cx="94" cy="94" r="5" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<rect x="-65" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-55" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-45" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-35" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-25" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-15" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-5" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="5" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="15" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="25" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="35" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="45" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="55" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="65" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/></g>
<g transform="rotate(270)">
<circle cx="94" cy="94" r="9" fill="var(--edge)" stroke="var(--line)" stroke-width="1"/>
<circle cx="94" cy="94" r="5" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<rect x="-65" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-55" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-45" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-35" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-25" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-15" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="-5" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="5" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="15" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="25" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="35" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="45" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="55" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/>
<rect x="65" y="82" width="5" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="0.6"/></g></g>
<g transform="translate(-163 337)">
<path d="M-9 0v40a9 4.7700000000000005 0 0 0 18 0V0Z" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polyline points="-8,2.19 -8,42.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-6,3.56 -6,43.56"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-4,4.27 -4,44.27"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-2,4.65 -2,44.65"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="0,4.77 0,44.77"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="8,2.19 8,42.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="7.346938775510203" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g></g>
<g transform="matrix(.866 .46 -.866 .46 -163 337)">
<circle cx="0" cy="0" r="4" fill="var(--line)" stroke="var(--line)" stroke-width="1"/></g>
<polyline points="-163,295 -163,337" stroke-dasharray="3 3" fill="none" stroke="var(--line)" stroke-width="0.9"/>
<g transform="translate(0 251)">
<path d="M-9 0v40a9 4.7700000000000005 0 0 0 18 0V0Z" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polyline points="-8,2.19 -8,42.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-6,3.56 -6,43.56"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-4,4.27 -4,44.27"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-2,4.65 -2,44.65"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="0,4.77 0,44.77"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="8,2.19 8,42.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="7.346938775510203" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g></g>
<g transform="matrix(.866 .46 -.866 .46 0 251)">
<circle cx="0" cy="0" r="4" fill="var(--line)" stroke="var(--line)" stroke-width="1"/></g>
<polyline points="0,209 0,251" stroke-dasharray="3 3" fill="none" stroke="var(--line)" stroke-width="0.9"/>
<g transform="translate(163 337)">
<path d="M-9 0v40a9 4.7700000000000005 0 0 0 18 0V0Z" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polyline points="-8,2.19 -8,42.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-6,3.56 -6,43.56"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-4,4.27 -4,44.27"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-2,4.65 -2,44.65"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="0,4.77 0,44.77"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="8,2.19 8,42.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="7.346938775510203" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g></g>
<g transform="matrix(.866 .46 -.866 .46 163 337)">
<circle cx="0" cy="0" r="4" fill="var(--line)" stroke="var(--line)" stroke-width="1"/></g>
<polyline points="163,295 163,337" stroke-dasharray="3 3" fill="none" stroke="var(--line)" stroke-width="0.9"/>
<g transform="translate(0 423)">
<path d="M-9 0v40a9 4.7700000000000005 0 0 0 18 0V0Z" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polyline points="-8,2.19 -8,42.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-6,3.56 -6,43.56"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-4,4.27 -4,44.27"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-2,4.65 -2,44.65"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="0,4.77 0,44.77"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="8,2.19 8,42.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="7.346938775510203" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g></g>
<g transform="matrix(.866 .46 -.866 .46 0 423)">
<circle cx="0" cy="0" r="4" fill="var(--line)" stroke="var(--line)" stroke-width="1"/></g>
<polyline points="0,381 0,423" stroke-dasharray="3 3" fill="none" stroke="var(--line)" stroke-width="0.9"/>
<polygon points="190.52,276.4 190.52,285.6 190.52,293.6 190.52,284.4" fill="var(--copper)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="190.52,276.4 190.52,285.6 190.52,293.6 190.52,284.4" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="190.52,285.6 8.66,382.2 8.66,390.2 190.52,293.6" fill="var(--copper)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="190.52,285.6 8.66,382.2 8.66,390.2 190.52,293.6" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="8.66,382.2 -8.66,382.2 -8.66,390.2 8.66,390.2" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="8.66,382.2 -8.66,382.2 -8.66,390.2 8.66,390.2" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-8.66,382.2 -190.52,285.6 -190.52,293.6 -8.66,390.2" fill="var(--oxide)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-8.66,382.2 -190.52,285.6 -190.52,293.6 -8.66,390.2" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-190.52,285.6 -190.52,276.4 -190.52,284.4 -190.52,293.6" fill="var(--oxide)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-190.52,285.6 -190.52,276.4 -190.52,284.4 -190.52,293.6" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 281)">
<polygon points="-105,-115 105,-115 115,-105 115,105 105,115 -105,115 -115,105 -115,-105" fill="var(--copper)" stroke="var(--line)" stroke-width="1.6"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 281)">
<rect x="-110" y="-110" width="220" height="220" rx="8" fill="none" stroke="var(--line)" stroke-width="0.9"/>
<g transform="rotate(0)">
<circle cx="94" cy="94" r="9" fill="var(--face)" stroke="var(--line)" stroke-width="1.3"/>
<circle cx="94" cy="94" r="5" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polyline points="-48,43 -48,67 -66.72,85.72 -66.72,96"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-66.72" cy="96" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-44,43 -44,59 -61.16,76.16 -61.16,96"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-61.16" cy="96" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-40,43 -40,68 -55.6,83.6 -55.6,91"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-55.599999999999994" cy="91" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-36,43 -36,58 -50.04,72.04 -50.04,99"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-50.04" cy="99" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-32,43 -32,67 -44.48,79.48 -44.48,90"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-44.48" cy="90" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-28,43 -28,57 -38.92,67.92 -38.92,93"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-38.919999999999995" cy="93" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-24,43 -24,54 -33.36,63.36 -33.36,90"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-33.36" cy="90" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-20,43 -20,65 -27.8,72.8 -27.8,98"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-27.799999999999997" cy="98" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-16,43 -16,58 -22.24,64.24 -22.24,96"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-22.24" cy="96" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-12,43 -12,53 -16.68,57.68 -16.68,98"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-16.68" cy="98" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-8,43 -8,55 -11.12,58.12 -11.12,102"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-11.12" cy="102" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-4,43 -4,54 -5.56,55.56 -5.56,89"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-5.56" cy="89" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="0,43 0,60 0,60 0,92"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="0.0" cy="92" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="4,43 4,53 5.56,54.56 5.56,98"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="5.56" cy="98" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="8,43 8,67 11.12,70.12 11.12,101"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="11.12" cy="101" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="12,43 12,67 16.68,71.68 16.68,94"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="16.68" cy="94" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="16,43 16,59 22.24,65.24 22.24,98"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="22.24" cy="98" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="20,43 20,60 27.8,67.8 27.8,97"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="27.799999999999997" cy="97" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="24,43 24,62 33.36,71.36 33.36,99"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="33.36" cy="99" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="28,43 28,53 38.92,63.92 38.92,96"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="38.919999999999995" cy="96" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="32,43 32,55 44.48,67.48 44.48,99"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="44.48" cy="99" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="36,43 36,61 50.04,75.04 50.04,96"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="50.04" cy="96" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="40,43 40,55 55.6,70.6 55.6,95"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="55.599999999999994" cy="95" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="44,43 44,61 61.16,78.16 61.16,100"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="61.16" cy="100" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="48,43 48,60 66.72,78.72 66.72,94"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="66.72" cy="94" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<rect x="-103" y="70" width="22" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<rect x="-102" y="72" width="20" height="3" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.7"/>
<rect x="-100" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<rect x="-95" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<rect x="-90" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<rect x="-85" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<polyline points="53,55 76,78 100,78"  fill="none" stroke="var(--face)" stroke-width="1.4"/></g>
<g transform="rotate(90)">
<circle cx="94" cy="94" r="9" fill="var(--face)" stroke="var(--line)" stroke-width="1.3"/>
<circle cx="94" cy="94" r="5" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polyline points="-48,43 -48,62 -66.72,80.72 -66.72,97"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-66.72" cy="97" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-44,43 -44,55 -61.16,72.16 -61.16,89"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-61.16" cy="89" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-40,43 -40,56 -55.6,71.6 -55.6,98"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-55.599999999999994" cy="98" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-36,43 -36,56 -50.04,70.04 -50.04,95"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-50.04" cy="95" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-32,43 -32,62 -44.48,74.48 -44.48,102"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-44.48" cy="102" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-28,43 -28,55 -38.92,65.92 -38.92,95"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-38.919999999999995" cy="95" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-24,43 -24,53 -33.36,62.36 -33.36,89"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-33.36" cy="89" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-20,43 -20,59 -27.8,66.8 -27.8,92"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-27.799999999999997" cy="92" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-16,43 -16,68 -22.24,74.24 -22.24,89"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-22.24" cy="89" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-12,43 -12,65 -16.68,69.68 -16.68,95"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-16.68" cy="95" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-8,43 -8,55 -11.12,58.12 -11.12,95"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-11.12" cy="95" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-4,43 -4,59 -5.56,60.56 -5.56,98"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-5.56" cy="98" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="0,43 0,61 0,61 0,101"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="0.0" cy="101" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="4,43 4,55 5.56,56.56 5.56,94"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="5.56" cy="94" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="8,43 8,63 11.12,66.12 11.12,93"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="11.12" cy="93" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="12,43 12,66 16.68,70.68 16.68,89"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="16.68" cy="89" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="16,43 16,56 22.24,62.24 22.24,101"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="22.24" cy="101" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="20,43 20,60 27.8,67.8 27.8,91"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="27.799999999999997" cy="91" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="24,43 24,56 33.36,65.36 33.36,100"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="33.36" cy="100" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="28,43 28,54 38.92,64.92 38.92,89"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="38.919999999999995" cy="89" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="32,43 32,68 44.48,80.48 44.48,96"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="44.48" cy="96" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="36,43 36,59 50.04,73.04 50.04,91"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="50.04" cy="91" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="40,43 40,59 55.6,74.6 55.6,96"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="55.599999999999994" cy="96" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="44,43 44,57 61.16,74.16 61.16,100"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="61.16" cy="100" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="48,43 48,65 66.72,83.72 66.72,95"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="66.72" cy="95" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<rect x="-103" y="70" width="22" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<rect x="-102" y="72" width="20" height="3" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.7"/>
<rect x="-100" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<rect x="-95" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<rect x="-90" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<rect x="-85" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<polyline points="53,55 76,78 100,78"  fill="none" stroke="var(--face)" stroke-width="1.4"/></g>
<g transform="rotate(180)">
<circle cx="94" cy="94" r="9" fill="var(--face)" stroke="var(--line)" stroke-width="1.3"/>
<circle cx="94" cy="94" r="5" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polyline points="-48,43 -48,65 -66.72,83.72 -66.72,90"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-66.72" cy="90" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-44,43 -44,59 -61.16,76.16 -61.16,95"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-61.16" cy="95" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-40,43 -40,61 -55.6,76.6 -55.6,89"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-55.599999999999994" cy="89" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-36,43 -36,62 -50.04,76.04 -50.04,102"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-50.04" cy="102" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-32,43 -32,59 -44.48,71.48 -44.48,89"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-44.48" cy="89" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-28,43 -28,65 -38.92,75.92 -38.92,91"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-38.919999999999995" cy="91" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-24,43 -24,56 -33.36,65.36 -33.36,102"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-33.36" cy="102" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-20,43 -20,57 -27.8,64.8 -27.8,89"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-27.799999999999997" cy="89" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-16,43 -16,67 -22.24,73.24 -22.24,92"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-22.24" cy="92" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-12,43 -12,53 -16.68,57.68 -16.68,93"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-16.68" cy="93" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-8,43 -8,63 -11.12,66.12 -11.12,101"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-11.12" cy="101" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-4,43 -4,62 -5.56,63.56 -5.56,102"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-5.56" cy="102" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="0,43 0,55 0,55 0,95"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="0.0" cy="95" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="4,43 4,55 5.56,56.56 5.56,90"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="5.56" cy="90" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="8,43 8,60 11.12,63.12 11.12,92"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="11.12" cy="92" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="12,43 12,64 16.68,68.68 16.68,89"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="16.68" cy="89" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="16,43 16,67 22.24,73.24 22.24,94"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="22.24" cy="94" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="20,43 20,68 27.8,75.8 27.8,91"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="27.799999999999997" cy="91" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="24,43 24,57 33.36,66.36 33.36,102"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="33.36" cy="102" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="28,43 28,65 38.92,75.92 38.92,102"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="38.919999999999995" cy="102" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="32,43 32,57 44.48,69.48 44.48,91"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="44.48" cy="91" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="36,43 36,60 50.04,74.04 50.04,93"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="50.04" cy="93" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="40,43 40,60 55.6,75.6 55.6,102"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="55.599999999999994" cy="102" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="44,43 44,59 61.16,76.16 61.16,100"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="61.16" cy="100" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="48,43 48,59 66.72,77.72 66.72,91"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="66.72" cy="91" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<rect x="-103" y="70" width="22" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<rect x="-102" y="72" width="20" height="3" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.7"/>
<rect x="-100" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<rect x="-95" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<rect x="-90" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<rect x="-85" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<polyline points="53,55 76,78 100,78"  fill="none" stroke="var(--face)" stroke-width="1.4"/></g>
<g transform="rotate(270)">
<circle cx="94" cy="94" r="9" fill="var(--face)" stroke="var(--line)" stroke-width="1.3"/>
<circle cx="94" cy="94" r="5" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<polyline points="-48,43 -48,65 -66.72,83.72 -66.72,99"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-66.72" cy="99" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-44,43 -44,55 -61.16,72.16 -61.16,96"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-61.16" cy="96" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-40,43 -40,54 -55.6,69.6 -55.6,95"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-55.599999999999994" cy="95" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-36,43 -36,56 -50.04,70.04 -50.04,90"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-50.04" cy="90" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-32,43 -32,61 -44.48,73.48 -44.48,89"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-44.48" cy="89" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-28,43 -28,65 -38.92,75.92 -38.92,92"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-38.919999999999995" cy="92" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-24,43 -24,66 -33.36,75.36 -33.36,93"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-33.36" cy="93" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-20,43 -20,68 -27.8,75.8 -27.8,102"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-27.799999999999997" cy="102" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-16,43 -16,58 -22.24,64.24 -22.24,93"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-22.24" cy="93" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-12,43 -12,55 -16.68,59.68 -16.68,100"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-16.68" cy="100" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="-8,43 -8,60 -11.12,63.12 -11.12,91"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="-11.12" cy="91" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-4,43 -4,55 -5.56,56.56 -5.56,96"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="-5.56" cy="96" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="0,43 0,59 0,59 0,93"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="0.0" cy="93" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="4,43 4,53 5.56,54.56 5.56,92"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="5.56" cy="92" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="8,43 8,61 11.12,64.12 11.12,90"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="11.12" cy="90" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="12,43 12,67 16.68,71.68 16.68,95"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="16.68" cy="95" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="16,43 16,54 22.24,60.24 22.24,92"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="22.24" cy="92" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="20,43 20,58 27.8,65.8 27.8,89"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="27.799999999999997" cy="89" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="24,43 24,64 33.36,73.36 33.36,93"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="33.36" cy="93" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="28,43 28,57 38.92,67.92 38.92,97"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="38.919999999999995" cy="97" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="32,43 32,64 44.48,76.48 44.48,90"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="44.48" cy="90" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="36,43 36,67 50.04,81.04 50.04,91"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="50.04" cy="91" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="40,43 40,57 55.6,72.6 55.6,94"  fill="none" stroke="var(--line)" stroke-width="1"/>
<circle cx="55.599999999999994" cy="94" r="1.45" fill="var(--copper)" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="44,43 44,54 61.16,71.16 61.16,98"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="61.16" cy="98" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<polyline points="48,43 48,68 66.72,86.72 66.72,89"  fill="none" stroke="var(--face)" stroke-width="1"/>
<circle cx="66.72" cy="89" r="1.45" fill="var(--copper)" stroke="var(--face)" stroke-width="0.85"/>
<rect x="-103" y="70" width="22" height="9" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<rect x="-102" y="72" width="20" height="3" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.7"/>
<rect x="-100" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<rect x="-95" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<rect x="-90" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<rect x="-85" y="82" width="2" height="10" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.55"/>
<polyline points="53,55 76,78 100,78"  fill="none" stroke="var(--face)" stroke-width="1.4"/></g></g>
<polygon points="84.87,264.16 84.87,267.84 84.87,280.84 84.87,277.16" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="84.87,264.16 84.87,267.84 84.87,280.84 84.87,277.16" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="84.87,267.84 3.46,311.08 3.46,324.08 84.87,280.84" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="84.87,267.84 3.46,311.08 3.46,324.08 84.87,280.84" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="3.46,311.08 -3.46,311.08 -3.46,324.08 3.46,324.08" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="3.46,311.08 -3.46,311.08 -3.46,324.08 3.46,324.08" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-3.46,311.08 -84.87,267.84 -84.87,280.84 -3.46,324.08" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-3.46,311.08 -84.87,267.84 -84.87,280.84 -3.46,324.08" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-84.87,267.84 -84.87,264.16 -84.87,277.16 -84.87,280.84" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-84.87,267.84 -84.87,264.16 -84.87,277.16 -84.87,280.84" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 266)">
<polygon points="-47,-51 47,-51 51,-47 51,47 47,51 -47,51 -51,47 -51,-47" fill="var(--line)" stroke="var(--line)" stroke-width="1.6"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 266)">
<rect x="-44" y="-44" width="88" height="88" rx="4" fill="var(--line)" stroke="var(--face)" stroke-width="1"/>
<rect x="-40" y="-40" width="80" height="80" rx="2" fill="none" stroke="var(--face)" stroke-width="0.4"/>
<circle cx="-34" cy="34" r="2" fill="var(--face)" stroke="var(--line)" stroke-width="0"/>
<g transform="translate(-29,-24) scale(1.4)">
<path fill="var(--face)" d="M0 34 16 2h9L9 34zm14 0 13.5-27L42 34h-9.5l-5-10.5L22.5 34Z"/></g>
<g transform="rotate(0)">
<rect x="-43" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-37" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-31" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-25" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-19" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-13" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-7" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-1" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="5" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="11" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="17" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="23" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="29" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="35" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="41" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/></g>
<g transform="rotate(90)">
<rect x="-43" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-37" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-31" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-25" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-19" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-13" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-7" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-1" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="5" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="11" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="17" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="23" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="29" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="35" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="41" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/></g>
<g transform="rotate(180)">
<rect x="-43" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-37" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-31" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-25" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-19" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-13" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-7" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-1" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="5" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="11" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="17" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="23" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="29" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="35" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="41" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/></g>
<g transform="rotate(270)">
<rect x="-43" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-37" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-31" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-25" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-19" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-13" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-7" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="-1" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="5" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="11" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="17" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="23" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="29" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="35" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/>
<rect x="41" y="51" width="2.8" height="7" rx="0" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/></g></g>
<polyline points="-163,159 -163,281" stroke-dasharray="4 4" fill="none" stroke="var(--line)" stroke-width="0.78"/>
<polyline points="0,73 0,195" stroke-dasharray="4 4" fill="none" stroke="var(--line)" stroke-width="0.78"/>
<polyline points="163,159 163,281" stroke-dasharray="4 4" fill="none" stroke="var(--line)" stroke-width="0.78"/>
<polyline points="0,245 0,367" stroke-dasharray="4 4" fill="none" stroke="var(--line)" stroke-width="0.78"/>
<polygon points="181.86,138.4 181.86,147.6 181.86,164.6 181.86,155.4" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="181.86,138.4 181.86,147.6 181.86,164.6 181.86,155.4" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="181.86,147.6 8.66,239.6 8.66,256.6 181.86,164.6" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="181.86,147.6 8.66,239.6 8.66,256.6 181.86,164.6" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="8.66,239.6 -8.66,239.6 -8.66,256.6 8.66,256.6" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="8.66,239.6 -8.66,239.6 -8.66,256.6 8.66,256.6" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-8.66,239.6 -181.86,147.6 -181.86,164.6 -8.66,256.6" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-8.66,239.6 -181.86,147.6 -181.86,164.6 -8.66,256.6" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-181.86,147.6 -181.86,138.4 -181.86,155.4 -181.86,164.6" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-181.86,147.6 -181.86,138.4 -181.86,155.4 -181.86,164.6" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 143)">
<polygon points="-100,-110 100,-110 110,-100 110,100 100,110 -100,110 -110,100 -110,-100" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/></g>
<g transform="matrix(.866 .46 -.866 .46 0 143)">
<rect x="-105" y="-105" width="210" height="210" rx="7" fill="none" stroke="var(--line)" stroke-width="1"/>
<g transform="rotate(0)">
<circle cx="94" cy="94" r="8" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<circle cx="94" cy="94" r="5" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<rect x="52.0" y="87" width="3.6" height="12" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="58.5" y="83" width="3.6" height="16" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="65.0" y="79" width="3.6" height="20" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="71.5" y="75" width="3.6" height="24" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="78.0" y="71" width="3.6" height="28" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="84.5" y="67" width="3.6" height="32" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/></g>
<g transform="rotate(90)">
<circle cx="94" cy="94" r="8" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<circle cx="94" cy="94" r="5" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<rect x="52.0" y="87" width="3.6" height="12" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="58.5" y="83" width="3.6" height="16" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="65.0" y="79" width="3.6" height="20" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="71.5" y="75" width="3.6" height="24" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="78.0" y="71" width="3.6" height="28" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="84.5" y="67" width="3.6" height="32" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/></g>
<g transform="rotate(180)">
<circle cx="94" cy="94" r="8" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<circle cx="94" cy="94" r="5" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<rect x="52.0" y="87" width="3.6" height="12" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="58.5" y="83" width="3.6" height="16" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="65.0" y="79" width="3.6" height="20" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="71.5" y="75" width="3.6" height="24" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="78.0" y="71" width="3.6" height="28" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="84.5" y="67" width="3.6" height="32" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/></g>
<g transform="rotate(270)">
<circle cx="94" cy="94" r="8" fill="var(--face)" stroke="var(--line)" stroke-width="1"/>
<circle cx="94" cy="94" r="5" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<rect x="52.0" y="87" width="3.6" height="12" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="58.5" y="83" width="3.6" height="16" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="65.0" y="79" width="3.6" height="20" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="71.5" y="75" width="3.6" height="24" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="78.0" y="71" width="3.6" height="28" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/>
<rect x="84.5" y="67" width="3.6" height="32" rx="1.8" fill="var(--line)" stroke="var(--line)" stroke-width="0.5"/></g>
<circle cx="0" cy="0" r="89" fill="var(--face)" stroke="var(--line)" stroke-width="1.5"/>
<circle cx="0" cy="0" r="84" fill="url(#dots)" stroke="var(--line)" stroke-width="1"/>
<circle cx="0" cy="0" r="80" fill="var(--line)" stroke="var(--line)" stroke-width="1.2"/>
<g transform="rotate(0)">
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.4"/>
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<path d="M-1 -19 Q-20 -52 9 -76 Q30 -76 46 -60 C14 -61 28 -33 16 -14Z" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/></g>
<g transform="rotate(40)">
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.4"/>
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<path d="M-1 -19 Q-20 -52 9 -76 Q30 -76 46 -60 C14 -61 28 -33 16 -14Z" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/></g>
<g transform="rotate(80)">
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.4"/>
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<path d="M-1 -19 Q-20 -52 9 -76 Q30 -76 46 -60 C14 -61 28 -33 16 -14Z" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/></g>
<g transform="rotate(120)">
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.4"/>
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<path d="M-1 -19 Q-20 -52 9 -76 Q30 -76 46 -60 C14 -61 28 -33 16 -14Z" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/></g>
<g transform="rotate(160)">
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.4"/>
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<path d="M-1 -19 Q-20 -52 9 -76 Q30 -76 46 -60 C14 -61 28 -33 16 -14Z" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/></g>
<g transform="rotate(200)">
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.4"/>
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<path d="M-1 -19 Q-20 -52 9 -76 Q30 -76 46 -60 C14 -61 28 -33 16 -14Z" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/></g>
<g transform="rotate(240)">
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.4"/>
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<path d="M-1 -19 Q-20 -52 9 -76 Q30 -76 46 -60 C14 -61 28 -33 16 -14Z" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/></g>
<g transform="rotate(280)">
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.4"/>
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<path d="M-1 -19 Q-20 -52 9 -76 Q30 -76 46 -60 C14 -61 28 -33 16 -14Z" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/></g>
<g transform="rotate(320)">
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.4"/>
<path d="M-5 -19 Q-27 -48 5 -77 Q30 -77 46 -60 C13 -61 29 -33 16 -14Z" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<path d="M-1 -19 Q-20 -52 9 -76 Q30 -76 46 -60 C14 -61 28 -33 16 -14Z" fill="var(--face)" stroke="var(--line)" stroke-width="0.8"/></g>
<circle cx="0" cy="0" r="25" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<circle cx="0" cy="0" r="21" fill="var(--copper)" stroke="var(--line)" stroke-width="1.2"/>
<circle cx="0" cy="0" r="7" fill="var(--face)" stroke="var(--line)" stroke-width="1.3"/>
<circle cx="0" cy="0" r="3" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<circle cx="0" cy="0" r="34" fill="none" stroke="var(--line)" stroke-width="3"/>
<circle cx="0" cy="0" r="34" fill="none" stroke="var(--face)" stroke-width="1.25"/>
<circle cx="0" cy="0" r="47" fill="none" stroke="var(--line)" stroke-width="3"/>
<circle cx="0" cy="0" r="47" fill="none" stroke="var(--face)" stroke-width="1.25"/>
<circle cx="0" cy="0" r="60" fill="none" stroke="var(--line)" stroke-width="3"/>
<circle cx="0" cy="0" r="60" fill="none" stroke="var(--face)" stroke-width="1.25"/>
<circle cx="0" cy="0" r="72" fill="none" stroke="var(--line)" stroke-width="3"/>
<circle cx="0" cy="0" r="72" fill="none" stroke="var(--face)" stroke-width="1.25"/>
<g transform="rotate(45)">
<rect x="-2.5" y="24" width="5" height="60" rx="2" fill="var(--face)" stroke="var(--line)" stroke-width="1.3"/></g>
<g transform="rotate(135)">
<rect x="-2.5" y="24" width="5" height="60" rx="2" fill="var(--face)" stroke="var(--line)" stroke-width="1.3"/></g>
<g transform="rotate(225)">
<rect x="-2.5" y="24" width="5" height="60" rx="2" fill="var(--face)" stroke="var(--line)" stroke-width="1.3"/></g>
<g transform="rotate(315)">
<rect x="-2.5" y="24" width="5" height="60" rx="2" fill="var(--face)" stroke="var(--line)" stroke-width="1.3"/></g></g>
<polyline points="-163,122 -163,143" stroke-dasharray="3 3" fill="none" stroke="var(--line)" stroke-width="0.8"/>
<g transform="translate(-163 90)">
<g transform="translate(0 6)">
<path d="M-4 0v24a4 2.12 0 0 0 8 0V0Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polyline points="-3,1.4 -3,25.4"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-1,2.05 -1,26.05"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="3,1.4 3,25.4"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="3.265306122448979" fill="var(--edge)" stroke="var(--line)" stroke-width="1.1"/></g></g>
<polyline points="-4,10 0,12 4,10"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,12.3 0,14.3 4,12.3"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,14.6 0,16.6 4,14.6"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,16.9 0,18.9 4,16.9"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,19.2 0,21.2 4,19.2"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,21.5 0,23.5 4,21.5"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,23.8 0,25.8 4,23.8"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,26.1 0,28.1 4,26.1"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,28.4 0,30.4 4,28.4"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<g transform="translate(0 0)">
<path d="M-9 0v7a9 4.7700000000000005 0 0 0 18 0V0Z" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polyline points="-8,2.19 -8,9.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-6,3.56 -6,10.56"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-4,4.27 -4,11.27"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-2,4.65 -2,11.65"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="0,4.77 0,11.77"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="8,2.19 8,9.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="7.346938775510203" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g></g>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="4.6" fill="var(--edge)" stroke="var(--line)" stroke-width="0.8"/>
<polyline points="-3,0 3,0"  fill="none" stroke="var(--line)" stroke-width="2"/>
<polyline points="0,-3 0,3"  fill="none" stroke="var(--line)" stroke-width="2"/></g></g>
<polyline points="0,36 0,57" stroke-dasharray="3 3" fill="none" stroke="var(--line)" stroke-width="0.8"/>
<g transform="translate(0 4)">
<g transform="translate(0 6)">
<path d="M-4 0v24a4 2.12 0 0 0 8 0V0Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polyline points="-3,1.4 -3,25.4"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-1,2.05 -1,26.05"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="3,1.4 3,25.4"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="3.265306122448979" fill="var(--edge)" stroke="var(--line)" stroke-width="1.1"/></g></g>
<polyline points="-4,10 0,12 4,10"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,12.3 0,14.3 4,12.3"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,14.6 0,16.6 4,14.6"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,16.9 0,18.9 4,16.9"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,19.2 0,21.2 4,19.2"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,21.5 0,23.5 4,21.5"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,23.8 0,25.8 4,23.8"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,26.1 0,28.1 4,26.1"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,28.4 0,30.4 4,28.4"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<g transform="translate(0 0)">
<path d="M-9 0v7a9 4.7700000000000005 0 0 0 18 0V0Z" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polyline points="-8,2.19 -8,9.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-6,3.56 -6,10.56"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-4,4.27 -4,11.27"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-2,4.65 -2,11.65"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="0,4.77 0,11.77"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="8,2.19 8,9.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="7.346938775510203" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g></g>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="4.6" fill="var(--edge)" stroke="var(--line)" stroke-width="0.8"/>
<polyline points="-3,0 3,0"  fill="none" stroke="var(--line)" stroke-width="2"/>
<polyline points="0,-3 0,3"  fill="none" stroke="var(--line)" stroke-width="2"/></g></g>
<polyline points="163,122 163,143" stroke-dasharray="3 3" fill="none" stroke="var(--line)" stroke-width="0.8"/>
<g transform="translate(163 90)">
<g transform="translate(0 6)">
<path d="M-4 0v24a4 2.12 0 0 0 8 0V0Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polyline points="-3,1.4 -3,25.4"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-1,2.05 -1,26.05"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="3,1.4 3,25.4"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="3.265306122448979" fill="var(--edge)" stroke="var(--line)" stroke-width="1.1"/></g></g>
<polyline points="-4,10 0,12 4,10"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,12.3 0,14.3 4,12.3"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,14.6 0,16.6 4,14.6"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,16.9 0,18.9 4,16.9"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,19.2 0,21.2 4,19.2"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,21.5 0,23.5 4,21.5"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,23.8 0,25.8 4,23.8"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,26.1 0,28.1 4,26.1"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,28.4 0,30.4 4,28.4"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<g transform="translate(0 0)">
<path d="M-9 0v7a9 4.7700000000000005 0 0 0 18 0V0Z" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polyline points="-8,2.19 -8,9.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-6,3.56 -6,10.56"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-4,4.27 -4,11.27"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-2,4.65 -2,11.65"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="0,4.77 0,11.77"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="8,2.19 8,9.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="7.346938775510203" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g></g>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="4.6" fill="var(--edge)" stroke="var(--line)" stroke-width="0.8"/>
<polyline points="-3,0 3,0"  fill="none" stroke="var(--line)" stroke-width="2"/>
<polyline points="0,-3 0,3"  fill="none" stroke="var(--line)" stroke-width="2"/></g></g>
<polyline points="0,208 0,229" stroke-dasharray="3 3" fill="none" stroke="var(--line)" stroke-width="0.8"/>
<g transform="translate(0 176)">
<g transform="translate(0 6)">
<path d="M-4 0v24a4 2.12 0 0 0 8 0V0Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polyline points="-3,1.4 -3,25.4"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-1,2.05 -1,26.05"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="3,1.4 3,25.4"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="3.265306122448979" fill="var(--edge)" stroke="var(--line)" stroke-width="1.1"/></g></g>
<polyline points="-4,10 0,12 4,10"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,12.3 0,14.3 4,12.3"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,14.6 0,16.6 4,14.6"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,16.9 0,18.9 4,16.9"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,19.2 0,21.2 4,19.2"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,21.5 0,23.5 4,21.5"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,23.8 0,25.8 4,23.8"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,26.1 0,28.1 4,26.1"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<polyline points="-4,28.4 0,30.4 4,28.4"  fill="none" stroke="var(--line)" stroke-width="0.94"/>
<g transform="translate(0 0)">
<path d="M-9 0v7a9 4.7700000000000005 0 0 0 18 0V0Z" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polyline points="-8,2.19 -8,9.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-6,3.56 -6,10.56"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-4,4.27 -4,11.27"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="-2,4.65 -2,11.65"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="0,4.77 0,11.77"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<polyline points="8,2.19 8,9.19"  fill="none" stroke="var(--line)" stroke-width="0.85"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="7.346938775510203" fill="var(--face)" stroke="var(--line)" stroke-width="1.1"/></g></g>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<circle cx="0" cy="0" r="4.6" fill="var(--edge)" stroke="var(--line)" stroke-width="0.8"/>
<polyline points="-3,0 3,0"  fill="none" stroke="var(--line)" stroke-width="2"/>
<polyline points="0,-3 0,3"  fill="none" stroke="var(--line)" stroke-width="2"/></g></g>
<polyline points="106,133 175,64 252,64"  fill="none" stroke="var(--line)" stroke-width="0.95"/>
<circle cx="106" cy="133" r="3" fill="var(--line)" stroke="var(--line)" stroke-width="0.8"/>
<circle cx="252" cy="64" r="15" fill="var(--face)" stroke="var(--line)" stroke-width="1"/><text x="252" y="68" text-anchor="middle" font-family="Consolas" font-size="12" fill="var(--line)">01</text>
<polyline points="-127,277 -188,216 -255,216"  fill="none" stroke="var(--line)" stroke-width="0.95"/>
<circle cx="-127" cy="277" r="3" fill="var(--line)" stroke="var(--line)" stroke-width="0.8"/>
<circle cx="-255" cy="216" r="15" fill="var(--face)" stroke="var(--line)" stroke-width="1"/><text x="-255" y="220" text-anchor="middle" font-family="Consolas" font-size="12" fill="var(--line)">02</text>
<polyline points="110,428 176,362 257,362"  fill="none" stroke="var(--line)" stroke-width="0.95"/>
<circle cx="110" cy="428" r="3" fill="var(--line)" stroke="var(--line)" stroke-width="0.8"/>
<circle cx="257" cy="362" r="15" fill="var(--face)" stroke="var(--line)" stroke-width="1"/><text x="257" y="366" text-anchor="middle" font-family="Consolas" font-size="12" fill="var(--line)">03</text>
<polyline points="-220,46 -210,46"  fill="none" stroke="var(--line)" stroke-width="0.92"/>
<polyline points="-215,41 -215,51"  fill="none" stroke="var(--line)" stroke-width="0.92"/>
<polyline points="204,496 214,496"  fill="none" stroke="var(--line)" stroke-width="0.92"/>
<polyline points="209,491 209,501"  fill="none" stroke="var(--line)" stroke-width="0.92"/>
<polyline points="222,242 232,242"  fill="none" stroke="var(--line)" stroke-width="0.92"/>
<polyline points="227,237 227,247"  fill="none" stroke="var(--line)" stroke-width="0.92"/>
<polyline points="-236,392 -226,392"  fill="none" stroke="var(--line)" stroke-width="0.92"/>
<polyline points="-231,387 -231,397"  fill="none" stroke="var(--line)" stroke-width="0.92"/></g></symbol>
<symbol id="art-systems" viewBox="0 0 96 100" stroke-linejoin="round" stroke-linecap="round">
<g transform="translate(48 43)">
<polygon points="38.97,17.62 38.97,20.38 38.97,34.38 38.97,31.62" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="38.97,17.62 38.97,20.38 38.97,34.38 38.97,31.62" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="38.97,20.38 2.6,39.7 2.6,53.7 38.97,34.38" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="38.97,20.38 2.6,39.7 2.6,53.7 38.97,34.38" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="2.6,39.7 -2.6,39.7 -2.6,53.7 2.6,53.7" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="2.6,39.7 -2.6,39.7 -2.6,53.7 2.6,53.7" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-2.6,39.7 -38.97,20.38 -38.97,34.38 -2.6,53.7" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-2.6,39.7 -38.97,20.38 -38.97,34.38 -2.6,53.7" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-38.97,20.38 -38.97,17.62 -38.97,31.62 -38.97,34.38" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-38.97,20.38 -38.97,17.62 -38.97,31.62 -38.97,34.38" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 19)">
<polygon points="-21,-24 21,-24 24,-21 24,21 21,24 -21,24 -24,21 -24,-21" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/></g>
<polyline points="7,39.28 7,45.28"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="11,37.15 11,43.15"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="15,35.02 15,41.02"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="19,32.89 19,38.89"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="23,30.76 23,36.76"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="27,28.64 27,34.64"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polygon points="-34,28 -24,33 -24,38 -34,33" fill="var(--copper)" stroke="var(--line)" stroke-width="0.75"/>
<circle cx="-10" cy="42.7" r="1.25" fill="var(--line)" stroke="var(--line)" stroke-width="0.55"/>
<circle cx="-15" cy="40.05" r="1.25" fill="var(--line)" stroke="var(--line)" stroke-width="0.55"/>
<polygon points="38.97,-1.38 38.97,1.38 38.97,15.38 38.97,12.62" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="38.97,-1.38 38.97,1.38 38.97,15.38 38.97,12.62" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="38.97,1.38 2.6,20.7 2.6,34.7 38.97,15.38" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="38.97,1.38 2.6,20.7 2.6,34.7 38.97,15.38" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="2.6,20.7 -2.6,20.7 -2.6,34.7 2.6,34.7" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="2.6,20.7 -2.6,20.7 -2.6,34.7 2.6,34.7" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-2.6,20.7 -38.97,1.38 -38.97,15.38 -2.6,34.7" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-2.6,20.7 -38.97,1.38 -38.97,15.38 -2.6,34.7" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-38.97,1.38 -38.97,-1.38 -38.97,12.62 -38.97,15.38" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-38.97,1.38 -38.97,-1.38 -38.97,12.62 -38.97,15.38" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<polygon points="-21,-24 21,-24 24,-21 24,21 21,24 -21,24 -24,21 -24,-21" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/></g>
<polyline points="7,20.28 7,26.28"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="11,18.15 11,24.15"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="15,16.02 15,22.02"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="19,13.89 19,19.89"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="23,11.76 23,17.76"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="27,9.64 27,15.64"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polygon points="-34,9 -24,14 -24,19 -34,14" fill="var(--copper)" stroke="var(--line)" stroke-width="0.75"/>
<circle cx="-10" cy="23.7" r="1.25" fill="var(--line)" stroke="var(--line)" stroke-width="0.55"/>
<circle cx="-15" cy="21.05" r="1.25" fill="var(--line)" stroke="var(--line)" stroke-width="0.55"/>
<polygon points="38.97,-20.38 38.97,-17.62 38.97,-3.62 38.97,-6.38" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="38.97,-20.38 38.97,-17.62 38.97,-3.62 38.97,-6.38" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="38.97,-17.62 2.6,1.7 2.6,15.7 38.97,-3.62" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="38.97,-17.62 2.6,1.7 2.6,15.7 38.97,-3.62" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="2.6,1.7 -2.6,1.7 -2.6,15.7 2.6,15.7" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="2.6,1.7 -2.6,1.7 -2.6,15.7 2.6,15.7" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-2.6,1.7 -38.97,-17.62 -38.97,-3.62 -2.6,15.7" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-2.6,1.7 -38.97,-17.62 -38.97,-3.62 -2.6,15.7" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-38.97,-17.62 -38.97,-20.38 -38.97,-6.38 -38.97,-3.62" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-38.97,-17.62 -38.97,-20.38 -38.97,-6.38 -38.97,-3.62" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 -19)">
<polygon points="-21,-24 21,-24 24,-21 24,21 21,24 -21,24 -24,21 -24,-21" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/></g>
<polyline points="7,1.28 7,7.28"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="11,-0.85 11,5.15"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="15,-2.98 15,3.02"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="19,-5.11 19,0.89"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="23,-7.24 23,-1.24"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polyline points="27,-9.36 27,-3.36"  fill="none" stroke="var(--line)" stroke-width="1.9"/>
<polygon points="-34,-10 -24,-5 -24,0 -34,-5" fill="var(--copper)" stroke="var(--line)" stroke-width="0.75"/>
<circle cx="-10" cy="4.699999999999999" r="1.25" fill="var(--line)" stroke="var(--line)" stroke-width="0.55"/>
<circle cx="-15" cy="2.05" r="1.25" fill="var(--line)" stroke="var(--line)" stroke-width="0.55"/>
<g transform="matrix(.866 .46 -.866 .46 0 -19)">
<polyline points="-14,-13 4,-13"  fill="none" stroke="var(--line)" stroke-width="1.6"/>
<polyline points="-14,-9 4,-9"  fill="none" stroke="var(--line)" stroke-width="1.6"/>
<polyline points="-14,-5 4,-5"  fill="none" stroke="var(--line)" stroke-width="1.6"/>
<polyline points="-14,-1 4,-1"  fill="none" stroke="var(--line)" stroke-width="1.6"/>
<polyline points="-14,3 4,3"  fill="none" stroke="var(--line)" stroke-width="1.6"/></g></g></symbol>
<symbol id="art-games" viewBox="0 0 96 100" stroke-linejoin="round" stroke-linecap="round">
<g transform="translate(46 57) rotate(-14) scale(1 .9)">
<path d="M0 -17C-9 -41 27 -30 21 -45 S-9 -50 -1 -67" fill="none" stroke="var(--line)" stroke-width="1.9"/>
<g transform="translate(0 8)">
<path d="M-40 16 Q-37 -18 -21 -21 Q0 -18 21 -21 Q37 -18 40 16 Q42 31 29 29 Q24 28 16 15 H-16 Q-24 28 -29 29 Q-42 31 -40 16Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/></g>
<g transform="translate(0 7)">
<path d="M-40 16 Q-37 -18 -21 -21 Q0 -18 21 -21 Q37 -18 40 16 Q42 31 29 29 Q24 28 16 15 H-16 Q-24 28 -29 29 Q-42 31 -40 16Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/></g>
<g transform="translate(0 6)">
<path d="M-40 16 Q-37 -18 -21 -21 Q0 -18 21 -21 Q37 -18 40 16 Q42 31 29 29 Q24 28 16 15 H-16 Q-24 28 -29 29 Q-42 31 -40 16Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/></g>
<g transform="translate(0 5)">
<path d="M-40 16 Q-37 -18 -21 -21 Q0 -18 21 -21 Q37 -18 40 16 Q42 31 29 29 Q24 28 16 15 H-16 Q-24 28 -29 29 Q-42 31 -40 16Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/></g>
<g transform="translate(0 4)">
<path d="M-40 16 Q-37 -18 -21 -21 Q0 -18 21 -21 Q37 -18 40 16 Q42 31 29 29 Q24 28 16 15 H-16 Q-24 28 -29 29 Q-42 31 -40 16Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/></g>
<g transform="translate(0 3)">
<path d="M-40 16 Q-37 -18 -21 -21 Q0 -18 21 -21 Q37 -18 40 16 Q42 31 29 29 Q24 28 16 15 H-16 Q-24 28 -29 29 Q-42 31 -40 16Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/></g>
<g transform="translate(0 2)">
<path d="M-40 16 Q-37 -18 -21 -21 Q0 -18 21 -21 Q37 -18 40 16 Q42 31 29 29 Q24 28 16 15 H-16 Q-24 28 -29 29 Q-42 31 -40 16Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/></g>
<g transform="translate(0 1)">
<path d="M-40 16 Q-37 -18 -21 -21 Q0 -18 21 -21 Q37 -18 40 16 Q42 31 29 29 Q24 28 16 15 H-16 Q-24 28 -29 29 Q-42 31 -40 16Z" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/></g>
<g transform="translate(0 0)">
<path d="M-40 16 Q-37 -18 -21 -21 Q0 -18 21 -21 Q37 -18 40 16 Q42 31 29 29 Q24 28 16 15 H-16 Q-24 28 -29 29 Q-42 31 -40 16Z" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/></g>
<g transform="translate(0 7)">
<path d="M-40 16 Q-37 -18 -21 -21 Q0 -18 21 -21 Q37 -18 40 16 Q42 31 29 29 Q24 28 16 15 H-16 Q-24 28 -29 29 Q-42 31 -40 16Z" fill="url(#dots)" stroke="var(--line)" stroke-width="0.92"/></g>
<path d="M-40 16 Q-37 -18 -21 -21 Q0 -18 21 -21 Q37 -18 40 16 Q42 31 29 29 Q24 28 16 15 H-16 Q-24 28 -29 29 Q-42 31 -40 16Z" fill="var(--face)" stroke="var(--line)" stroke-width="1.45"/>
<polygon points="-25,-11 -19,-11 -19,-5 -13,-5 -13,1 -19,1 -19,7 -25,7 -25,1 -31,1 -31,-5 -25,-5" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<circle cx="17" cy="3" r="4.8" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<circle cx="17" cy="1" r="4.8" fill="var(--copper)" stroke="var(--line)" stroke-width="1.25"/>
<circle cx="28" cy="-3" r="4.8" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<circle cx="28" cy="-5" r="4.8" fill="var(--copper)" stroke="var(--line)" stroke-width="1.25"/>
<rect x="-7" y="4" width="5" height="2" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="1"/>
<rect x="2" y="4" width="5" height="2" rx="1" fill="var(--line)" stroke="var(--line)" stroke-width="1"/></g></symbol>
<symbol id="art-maker" viewBox="0 0 96 100" stroke-linejoin="round" stroke-linecap="round">
<g transform="translate(48 43)">
<g transform="translate(0 0)">
<polygon points="18.19,0 18.19,0 18.19,21 18.19,21" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,0 18.19,0 18.19,21 18.19,21" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="18.19,0 0,9.66 0,30.66 18.19,21" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,0 0,9.66 0,30.66 18.19,21" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,9.66 0,9.66 0,30.66 0,30.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,9.66 0,9.66 0,30.66 0,30.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,9.66 -18.19,0 -18.19,21 0,30.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,9.66 -18.19,0 -18.19,21 0,30.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-18.19,0 -18.19,0 -18.19,21 -18.19,21" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-18.19,0 -18.19,0 -18.19,21 -18.19,21" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<polygon points="-10.5,-10.5 10.5,-10.5 10.5,-10.5 10.5,10.5 10.5,10.5 -10.5,10.5 -10.5,10.5 -10.5,-10.5" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/></g></g>
<g transform="translate(20 11)">
<polygon points="18.19,0 18.19,0 18.19,21 18.19,21" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,0 18.19,0 18.19,21 18.19,21" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="18.19,0 0,9.66 0,30.66 18.19,21" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,0 0,9.66 0,30.66 18.19,21" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,9.66 0,9.66 0,30.66 0,30.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,9.66 0,9.66 0,30.66 0,30.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,9.66 -18.19,0 -18.19,21 0,30.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,9.66 -18.19,0 -18.19,21 0,30.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-18.19,0 -18.19,0 -18.19,21 -18.19,21" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-18.19,0 -18.19,0 -18.19,21 -18.19,21" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<polygon points="-10.5,-10.5 10.5,-10.5 10.5,-10.5 10.5,10.5 10.5,10.5 -10.5,10.5 -10.5,10.5 -10.5,-10.5" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/></g></g>
<g transform="translate(-20 11)">
<polygon points="18.19,0 18.19,0 18.19,21 18.19,21" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,0 18.19,0 18.19,21 18.19,21" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="18.19,0 0,9.66 0,30.66 18.19,21" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,0 0,9.66 0,30.66 18.19,21" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,9.66 0,9.66 0,30.66 0,30.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,9.66 0,9.66 0,30.66 0,30.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,9.66 -18.19,0 -18.19,21 0,30.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,9.66 -18.19,0 -18.19,21 0,30.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-18.19,0 -18.19,0 -18.19,21 -18.19,21" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-18.19,0 -18.19,0 -18.19,21 -18.19,21" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<polygon points="-10.5,-10.5 10.5,-10.5 10.5,-10.5 10.5,10.5 10.5,10.5 -10.5,10.5 -10.5,10.5 -10.5,-10.5" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/></g></g>
<g transform="translate(0 22)">
<polygon points="18.19,0 18.19,0 18.19,21 18.19,21" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,0 18.19,0 18.19,21 18.19,21" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="18.19,0 0,9.66 0,30.66 18.19,21" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,0 0,9.66 0,30.66 18.19,21" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,9.66 0,9.66 0,30.66 0,30.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,9.66 0,9.66 0,30.66 0,30.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,9.66 -18.19,0 -18.19,21 0,30.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,9.66 -18.19,0 -18.19,21 0,30.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-18.19,0 -18.19,0 -18.19,21 -18.19,21" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-18.19,0 -18.19,0 -18.19,21 -18.19,21" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 0)">
<polygon points="-10.5,-10.5 10.5,-10.5 10.5,-10.5 10.5,10.5 10.5,10.5 -10.5,10.5 -10.5,10.5 -10.5,-10.5" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/></g></g>
<g transform="translate(0 0)">
<polygon points="18.19,-24 18.19,-24 18.19,-3 18.19,-3" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,-24 18.19,-24 18.19,-3 18.19,-3" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="18.19,-24 0,-14.34 0,6.66 18.19,-3" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,-24 0,-14.34 0,6.66 18.19,-3" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,-14.34 0,-14.34 0,6.66 0,6.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,-14.34 0,-14.34 0,6.66 0,6.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,-14.34 -18.19,-24 -18.19,-3 0,6.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,-14.34 -18.19,-24 -18.19,-3 0,6.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-18.19,-24 -18.19,-24 -18.19,-3 -18.19,-3" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-18.19,-24 -18.19,-24 -18.19,-3 -18.19,-3" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 -24)">
<polygon points="-10.5,-10.5 10.5,-10.5 10.5,-10.5 10.5,10.5 10.5,10.5 -10.5,10.5 -10.5,10.5 -10.5,-10.5" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/></g></g>
<g transform="translate(20 11)">
<polygon points="18.19,-24 18.19,-24 18.19,-3 18.19,-3" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,-24 18.19,-24 18.19,-3 18.19,-3" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="18.19,-24 0,-14.34 0,6.66 18.19,-3" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,-24 0,-14.34 0,6.66 18.19,-3" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,-14.34 0,-14.34 0,6.66 0,6.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,-14.34 0,-14.34 0,6.66 0,6.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,-14.34 -18.19,-24 -18.19,-3 0,6.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,-14.34 -18.19,-24 -18.19,-3 0,6.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-18.19,-24 -18.19,-24 -18.19,-3 -18.19,-3" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-18.19,-24 -18.19,-24 -18.19,-3 -18.19,-3" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 -24)">
<polygon points="-10.5,-10.5 10.5,-10.5 10.5,-10.5 10.5,10.5 10.5,10.5 -10.5,10.5 -10.5,10.5 -10.5,-10.5" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/></g></g>
<g transform="translate(-20 11)">
<polygon points="18.19,-24 18.19,-24 18.19,-3 18.19,-3" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,-24 18.19,-24 18.19,-3 18.19,-3" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="18.19,-24 0,-14.34 0,6.66 18.19,-3" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,-24 0,-14.34 0,6.66 18.19,-3" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,-14.34 0,-14.34 0,6.66 0,6.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,-14.34 0,-14.34 0,6.66 0,6.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,-14.34 -18.19,-24 -18.19,-3 0,6.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,-14.34 -18.19,-24 -18.19,-3 0,6.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-18.19,-24 -18.19,-24 -18.19,-3 -18.19,-3" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-18.19,-24 -18.19,-24 -18.19,-3 -18.19,-3" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 -24)">
<polygon points="-10.5,-10.5 10.5,-10.5 10.5,-10.5 10.5,10.5 10.5,10.5 -10.5,10.5 -10.5,10.5 -10.5,-10.5" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/></g></g>
<g transform="translate(0 22)">
<polygon points="18.19,-24 18.19,-24 18.19,-3 18.19,-3" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,-24 18.19,-24 18.19,-3 18.19,-3" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="18.19,-24 0,-14.34 0,6.66 18.19,-3" fill="var(--face)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,-24 0,-14.34 0,6.66 18.19,-3" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,-14.34 0,-14.34 0,6.66 0,6.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,-14.34 0,-14.34 0,6.66 0,6.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,-14.34 -18.19,-24 -18.19,-3 0,6.66" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,-14.34 -18.19,-24 -18.19,-3 0,6.66" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-18.19,-24 -18.19,-24 -18.19,-3 -18.19,-3" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-18.19,-24 -18.19,-24 -18.19,-3 -18.19,-3" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 -24)">
<polygon points="-10.5,-10.5 10.5,-10.5 10.5,-10.5 10.5,10.5 10.5,10.5 -10.5,10.5 -10.5,10.5 -10.5,-10.5" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/></g></g>
<g transform="translate(0 22)">
<polygon points="18.19,-36 18.19,-36 18.19,-15 18.19,-15" fill="var(--copper)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,-36 18.19,-36 18.19,-15 18.19,-15" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="18.19,-36 0,-26.34 0,-5.34 18.19,-15" fill="var(--copper)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="18.19,-36 0,-26.34 0,-5.34 18.19,-15" fill="url(#dots)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,-26.34 0,-26.34 0,-5.34 0,-5.34" fill="var(--edge)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,-26.34 0,-26.34 0,-5.34 0,-5.34" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="0,-26.34 -18.19,-36 -18.19,-15 0,-5.34" fill="var(--oxide)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="0,-26.34 -18.19,-36 -18.19,-15 0,-5.34" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<polygon points="-18.19,-36 -18.19,-36 -18.19,-15 -18.19,-15" fill="var(--oxide)" stroke="var(--line)" stroke-width="1.25"/>
<polygon points="-18.19,-36 -18.19,-36 -18.19,-15 -18.19,-15" fill="url(#lines)" stroke="var(--line)" stroke-width="0"/>
<g transform="matrix(.866 .46 -.866 .46 0 -36)">
<polygon points="-10.5,-10.5 10.5,-10.5 10.5,-10.5 10.5,10.5 10.5,10.5 -10.5,10.5 -10.5,10.5 -10.5,-10.5" fill="var(--copper)" stroke="var(--line)" stroke-width="1.6"/></g></g></g></symbol>
<symbol id="art-lab" viewBox="0 0 96 100" stroke-linejoin="round" stroke-linecap="round">
<path d="M38 22V46L15 80 Q10 90 23 90H73 Q86 90 81 80L58 46V22Z" fill="var(--face)" stroke="var(--line)" stroke-width="1.7"/>
<path d="M42 22V47L19 81 Q16 87 24 87H72 Q80 87 77 81L54 47V22Z" fill="none" stroke="var(--line)" stroke-width="1"/>
<path d="M19 81L32 61Q41 57 49 61T65 62L77 81Q80 87 72 87H24Q16 87 19 81Z" fill="var(--copper)" stroke="var(--line)" stroke-width="1.15"/>
<rect x="34" y="18" width="28" height="7" rx="3" fill="var(--face)" stroke="var(--line)" stroke-width="1.6"/>
<polyline points="49,30 54,30"  fill="none" stroke="var(--line)" stroke-width="1.2"/>
<polyline points="49,34 54,34"  fill="none" stroke="var(--line)" stroke-width="1.2"/>
<polyline points="49,38 54,38"  fill="none" stroke="var(--line)" stroke-width="1.2"/>
<polyline points="49,42 54,42"  fill="none" stroke="var(--line)" stroke-width="1.2"/>
<circle cx="47" cy="10" r="3" fill="var(--face)" stroke="var(--line)" stroke-width="1.12"/>
<circle cx="57" cy="3" r="1.6" fill="var(--face)" stroke="var(--line)" stroke-width="1.12"/>
<circle cx="44" cy="54" r="2" fill="var(--face)" stroke="var(--line)" stroke-width="1.12"/>
<circle cx="34" cy="79" r="3" fill="var(--face)" stroke="var(--line)" stroke-width="1.12"/>
<circle cx="54" cy="67" r="2.4" fill="var(--face)" stroke="var(--line)" stroke-width="1.12"/>
<circle cx="61" cy="76" r="1.4" fill="var(--face)" stroke="var(--line)" stroke-width="1.12"/>
<circle cx="40" cy="70" r="1.5" fill="var(--face)" stroke="var(--line)" stroke-width="1.12"/></symbol></svg>`);
