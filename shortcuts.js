const get=id=>document.getElementById(id)
function explain(title,body){
 get('tipTitle').textContent=title
 get('tipText').textContent=body
 get('tip').showModal()
}
get('learn').onclick=()=>get('guide').showModal()
get('privacy').onclick=()=>explain('파일 처리 방식','원본 PDF와 파일명은 서버에 보내지 않습니다. 변환한 PDF는 저장 버튼을 누르면 기기에 내려받습니다. 통계에 동의한 경우에만 용지가 절약된 저장 건수와 절약 장수를 집계합니다. 서비스 제공자의 접속 로그는 남을 수 있습니다.')
const items=[
 ['인쇄 범위','페이지 범위에 1-3, 5를 입력하면 1~3쪽과 5쪽만 선택합니다. 전체를 인쇄하려면 비워 두세요.','#3276bb','M16 14h17l9 9v26H16z M32 14v10h10 M22 31h13 M22 39h8'],
 ['빈 쪽 찾기','최적화 실행 후 빈 쪽 후보가 점선으로 표시됩니다. 남길 쪽에 유지를 체크하고 삭제 확인을 누르세요.','#d54d69','M12 15h25v32H12z M34 37l13 13m0-13L34 50'],
 ['모아찍기','두 쪽이 최소 축소 비율을 지키면서 한 장에 들어갈 때 자동으로 합칩니다. 비율을 낮추면 글자가 작아질 수 있습니다.','#8655b6','M11 12h36v40H11z M11 32h36 M19 21h18 M19 41h18'],
 ['여백 조절','가장자리 여백을 5~30mm로 조절할 수 있습니다. 회전된 쪽이나 주석이 있는 쪽 등은 원본을 유지할 수 있습니다.','#008368','M10 12h38v40H10z M18 20h22v24H18z'],
 ['확대 보기','원본이나 결과의 작은 이미지를 누르면 크게 볼 수 있습니다. 닫기를 누르면 작업하던 화면으로 돌아갑니다.','#be690b','M39 26a14 14 0 1 1-28 0 14 14 0 0 1 28 0 M35 36l14 14 M19 26h12 M25 20v12'],
 ['양면 인쇄','미리보기에서 양면을 선택하면 필요한 용지 수를 계산합니다. 실제 인쇄할 때는 프린터에서도 양면을 선택하세요.','#34749d','M12 18h25v32H12z M21 12h23v30 M18 29h13 M18 38h9'],
 ['절약량','인쇄 단가를 입력하면 결과 화면에서 장당 또는 면당 기준으로 예상 절약액을 비교할 수 있습니다.','#258055','M10 12v37h40 M19 40V30 M30 40V22 M41 40V13']
]
for(const [title,body,color,path] of items){
 const b=document.createElement('button')
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 60 60"><rect x="6" y="8" rx="10" width="48" height="48" fill="'+color+'" opacity=".10"/><path stroke="'+color+'" stroke-width="3.4" fill="none" stroke-linejoin="round" stroke-linecap="round" d="'+path+'"/></svg>'+title
 b.onclick=()=>explain(title,body)
 get('shortcuts').append(b)
}
