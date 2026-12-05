window.ANNNONG_POSTS = (window.ANNNONG_POSTS || []).filter(p => p.slug !== 'wireshark');
window.ANNNONG_POSTS.push({
  "slug": "wireshark",
  "category": "docs",
  "title": "Wireshark를 활용한 네트워크 패킷 분석 실습",
  "date": "2026-12-05",
  "excerpt": "Wireshark를 실행하고 eth0 인터페이스에서 웹페이지 접속 및 Nmap 스캔 시 발생하는 패킷을 확인한 실습 기록.",
  "tags": [
    "Wireshark",
    "Kali Linux",
    "Nmap",
    "패킷 분석"
  ],
  "type": "RESEARCH NOTE",
  "body": "## 0. Wireshark 설치 및 버전 확인\n\n```bash\nwireshark --version\n```\n\n//wireshark가 깔려있나 확인\n\n```bash\nsudo apt update\nsudo apt install wireshark -y\n```\n\n// 설치 명령어\n\n보통 칼리리눅스는 왠만한 툴이 다 깔려있음\n\n## 1. wireshark 실행\n\n터미널에\n\n```bash\nwireshark\n```\n\n치면 툴이 실행됨\n\n툴을 실행 시키고 eth0 클릭\n\n![1. wireshark 실행](2.%20wireshark/1.%20wireshark%20%EC%8B%A4%ED%96%89.png)\n\n## 2. eth0을 클릭\n\n외부와 통신하는걸 볼 수 있음\n\n![2. eth0을 클릭](2.%20wireshark/2.%20eth0%EC%9D%84%20%ED%81%B4%EB%A6%AD.png)\n\n## 3. 웹페이지 접속시\n\n프로토콜과 데이터 크기 무슨 데이터가 오고 가는지 감시\n\n![3. 웹페이지 접속시](2.%20wireshark/3.%20%EC%9B%B9%ED%8E%98%EC%9D%B4%EC%A7%80%20%EC%A0%91%EC%86%8D%EC%8B%9C.png)\n\n## 4. Nmap 스캔 시 TCP 패킷 및 RST 확인\n\n```bash\nsudo nmap -n -Pn -sS -p 3001 192.0.2.113\n```\n\n※ 공개용 글에서는 내부 IP를 예시 IP로 변경함.\n\nnmap으로 스캔시 TCP 프로토콜이 많이 발생 되는게 확인\n\nRST 가 발생함 발생한다고 해서 무조건적인 포트스캔은 아니지만 많이 발생하면 포트스캔일 확률이 높고\n\nRST가 발생하기 전에 어떤 패킷이 오고 갔는지 확인 해야함\n\n## 5. 실습 후 느낀 점\n\n결론 : 오고가는 패킷을 분석하는 용도이고 일단 다른 실습을 해보면서 공격을 주고 받아야 실질적인 툴 사용 실력이 늘거 같음",
  "publishedAt": "2026-12-05T06:53:50Z"
});
