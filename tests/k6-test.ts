import http from "k6/http";
import { check, sleep } from "k6";

// PART 1: Options — how many VUs, how long
export const options = {
  vus: 20,
  duration: "30s",
  thresholds: {
    // 95% of requests must finish within 500ms
    http_req_duration: ["p(95)<500"],

    // 99% within 1000ms
    http_req_duration: ["p(95)<500", "p(99)<1000"],

    // Error rate must stay below 1%
    http_req_failed: ["rate<0.01"],

    // At least 95% of checks must pass
    checks: ["rate>0.95"],

    // Custom metric threshold
    // my_custom_metric: ["p(95)<300"],
  },
};

// PART 2: Default function — runs on every VU, every iteration
export default function () {
  const res = http.get("https://dummyjson.com/products/1");
}

// Convert to k6
// curl 'https://shopee.co.th/api/v4/web/subcart' \
// -X POST \
// -H 'Host: shopee.co.th' \
// -H 'Connection: keep-alive' \
// -H 'sec-ch-ua-platform: "Windows"' \
// -H 'af-ac-enc-dat: c0858e9e51895ad9' \
// -H 'x-sap-ri: 71bc116ad6d117f8a289f9370a010541e9a08a26987037938b21' \
// -H 'af-ac-enc-sz-token: DPmLxKIwWZ3HD7M243+Sbw==|MtknT5FJSBi9PIihmdL1IeQ9X+9xJcSCaAbv4xEQYcgBsCrebSQZi9jsDpxopYmZNYfPvNPo+Cs=|Ax93VSJAJMekI0lv|08|3' \
// -H 'sec-ch-ua: "Google Chrome";v="147", "Not.A/Brand";v="8", "Chromium";v="147"' \
// -H 'sec-ch-ua-mobile: ?0' \
// -H 'x-sz-sdk-version: 1.12.38' \
// -H 'User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36' \
// -H 'x-sap-sec: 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' \
// -H 'Accept: */*' \
// -H 'Origin: https://shopee.co.th' \
// -H 'Sec-Fetch-Site: same-origin' \
// -H 'Sec-Fetch-Mode: cors' \
// -H 'Sec-Fetch-Dest: empty' \
// -H 'Referer: https://shopee.co.th/shop/10822?mmp_pid=an_15329400000&uls_trackid=55nafg1000pj&utm_campaign=id_103SICWeYXX&utm_content=25526----&utm_medium=affiliates&utm_source=an_15329400000&utm_term=extephtzhj36&gad_source=1&gad_campaignid=23045309932&gbraid=0AAAABBhpBCQmbToHVRzqGW6GFG-th5tpU&gclid=Cj0KCQjwoMXQBhDcARIsAH-eEtvTt9Lb0QhpXUeAq7JrvzvufHQivthamZ22CEDjBR4eOVHwvT2XPJ0aAsoOEALw_wcB' \
// -H 'Accept-Language: en,th;q=0.9,th-TH;q=0.8' \
// -H 'Content-Type: application/json' \
// --cookie '_ga=GA1.1.873617290.1771984409; _fbp=fb.2.1771984409537.123894203996729987; _ga_QF4D5WLEXF=GS2.1.s1772198318$o5$g1$t1772198339$j39$l0$h0; _gcl_au=1.1.1537886641.1774291941; _QPWSDCXHZQA=455a914b-831e-4851-e939-3f4f98ba3a17; REC7iLP4Q=c35f05fc-1d00-417e-9d94-5d6a4e08e32a; language=th; SPC_R_T_IV=ODc3NmcwSlo2RjAwcWE3eQ==; SPC_T_ID=a0huuzuaYhcLIXp8eyn3mYbV9hrPWn7tVz//tWGGB61/IN3T1VixN1yaxD96SAJT6HpdEzs9zZwQMUrYnvTmxDf+CXnyxcDCgMPlaQU/1N5UuOZWOeVYGWp/IrBPxxf436sSfLkhWEdaOYZj4Ioe8o1KCtAtop2044EBIIuGa2E=; SPC_T_IV=ODc3NmcwSlo2RjAwcWE3eQ==; SPC_F=J1EF1amjLKLWuR1FNKiXHiXUgcZDWGaL; REC_T_ID=6d840a9e-26e9-11f1-bf18-2a9c787c74b8; SPC_R_T_ID=a0huuzuaYhcLIXp8eyn3mYbV9hrPWn7tVz//tWGGB61/IN3T1VixN1yaxD96SAJT6HpdEzs9zZwQMUrYnvTmxDf+CXnyxcDCgMPlaQU/1N5UuOZWOeVYGWp/IrBPxxf436sSfLkhWEdaOYZj4Ioe8o1KCtAtop2044EBIIuGa2E=; SPC_CLIENTID=SjFFRjFhbWpMS0xXnkauaxidgpvfjpyx; _gcl_gs=2.1.k1$i1779547225$u53717482; _med=affiliates; _sapid=60cf97b1854456d865925bb3111804270a42d4daed59d4c65ebf2d18; csrftoken=T0nQadhFowBtWBiYyY05DUzOqQgtQGeZ; ssr-tz=Asia/Bangkok; SPC_SI=SYgFagAAAABjN29aRHplNE5l2AAAAAAAYUk2Z2wyc2Y=; SPC_SEC_SI=v1-d0oyaXB6b1J1VllsaGNaSe67i/CQbv4BVMsqzytmv8vSv2e52KRihGuKXlBm8x7jM8kqfz5WyJLqmu5Xnxhjm8joGGR1QCwtEXhXN4xA62Q=; _gcl_aw=GCL.1779547233.Cj0KCQjwoMXQBhDcARIsAH-eEtvTt9Lb0QhpXUeAq7JrvzvufHQivthamZ22CEDjBR4eOVHwvT2XPJ0aAsoOEALw_wcB; _ga_LB1RXY1EGG=GS2.1.s1779547233$o6$g0$t1779547233$j60$l0$h2021123572; shopee_webUnique_ccd=DPmLxKIwWZ3HD7M243%2BSbw%3D%3D%7CMtknT5FJSBi9PIihmdL1IeQ9X%2B9xJcSCaAbv4xEQYcgBsCrebSQZi9jsDpxopYmZNYfPvNPo%2BCs%3D%7CAx93VSJAJMekI0lv%7C08%7C3; ds=b304addd2da79433afdb357b47339cfb' \
// -d '{"data":"BwAPQkIAcK5CQUQ7pTtJBeZSIsPtGRd1jSifUluVwd+A0n7gsnYuoiSXnP9JovFPfxRiDmNdfeXLuuc+JeAJEj+UWwcNxN/2RZM29XDwmnXFMXVpI2ne85nMAP7pN/PHvcFsDxvcxqT/XejZ/qe2d2n3JUigllcFcO+2hTnxXh3xmFD05pETgrIIxk3JsYFiXhAMyXN8A7cwclrJgsB9wvz2vvKJ+MGieZNcUTXCxOYGYsyHaZWYAVAGCGYSGWhBgNRAeEYp7wjqu9q0MZ38dXoF2oHa/rOJIbCitgObnO0CNLDyg2PwS4h9nPEXMPaQ1F9jGUfuYM9VTAaCBq7/Og2xuehusBn6hlivn+HEid0LLYOtxl6HYDZ/eE4TGubhbJc6gWO77JxnNd4TExySnt4TCvybXZKmcMUs3BFi53kj2fwTIMZ8iEN75THFA8v5aynctorH6RCKpjHH1qsVV0EToPTRzk8pjFuQmLadDPV4CtrAovxV0PTPpwo2ETaLf7qiCP6Dbg8c4IdsF+hz+P/SgANcyIHWgOEdEYTMCObl74CfgpOfwJK4k1tkA47/WjuZDyiFGWNILHXLpbkV4h5xYeM9nYk19MUGLuuO7IeR31+jztmh/mEEOV7mus1PdCEzbWEdok3QcMiJj++La1kUOjonGal5RyX/jAoifM4Eo1F4I4YPmm+GCWVAZae0113GWiemBg8AzBxABRUS8SutBpgk53GKoReRR2LoFk+XrS034Gkic/zoxPbtqdk+oR/Qok4dLQrh0bL6w43/vWizrcFtJVjJRU6TZoC4a9FEKjRsIt2C2SQdqWR/hhVYvPRiMyi+DkgCP0NKq+vC9ojKjuKKbIh7LW9L80JmdHSWIg8AXYlC3CZvZFIU3ePGZqtmVShCJZQEgrWu91FIpp7MVtf5PoD8xrTL+Plqz5nepSIuSrOH/EYpSFJCRzvoUekxXgh+Un0w4P5faosbw5PpvlErWvgSB9bgRf5vxU0hZ26csFjC68pvLL20o0nqSy80/Clrkl03gtQ2TXYu9W9BqZ5mcu6ifvz0NLEmuCZBBEHrYob48a1/fHtkcjm5fDBGiRFb7r+F/1SFvEeGRNQgJq/hSQQxFFrJHeWYz59im0zVX5Zwj5p5C6Rxcvn7Pl3a3EcdYNZQJNoy7dTvgcjIzxG/cJ6+t2+KL0tAOLg8juXxzZP7DxwGBkC+nwDhQtuurjCPIq+JErArQPrlBFGfwnCag3qwggqyGDyyzg/hSXpqkqSW5svfjn8qYwOLkvIRRisxdNsNK6AZi7I91m/JFynpbm1qKHk1Lp76PA20O7WO//rZSRiF+gYEl+XfXvFvkjDjFNQ8kzobGHOljck4fN1T1L6jcoNmBail2x+xRc1iDDLsWgxgGG8vacWsHg9TTlusZPTqWsjTY+z8b8d+O1FnRUjeQU3ZN+9XOlFok+ZkBJvtunk63d+6xHbdLm/lyjjO2dJvb7+1A41mlsq+35AgR9vKVFByIjY8oL47WkhFGclIzMZ3FAYGUF1h7FDAah8xB/q8qpMByAQPmS8D/5cOyEJb5pxm2Lc/4+987mixvTnwb81YhJ7h5ZEUEmMjRnD8+xT44YEqFQU/2i8w3znvn2SBJWRfj83e8U+Lfn8TAhFz79xzNUiSLKVZBgAUlTrmFekHQOFYrEkCLiE7eN23nw3g+qJ4/a1j1FNXRU4Na4VhxMGK+J9BviNxC4dD+lDaKxdriv2uuqgRAgjiXwan5OkRHJ/3KT/ifDC+Pg1+BvMsyumsfQzqyw+t/yYU3r0aYWzzq1CJ9DTzL/Z/gqxERWkPo98b3F0Ixsjhx6Fs4//acBQjDimIDyEINq5Z4Hae/0Hs0zWjQ1CDe/ssMSlCwM3/Ew1HMH3X5nGO/sjthzxIPpPLScOaLRrPoASA40105uQ/DEkpXDl2+ojw5ZSAIHWTDQiJI3S1Z/lnesEx0ugJn1HHs//OruwYsoxXaPfwoPqMgs4vbmo7h2wGNeHOV0MBfA=="}' \
// --proxy http://localhost:9090
