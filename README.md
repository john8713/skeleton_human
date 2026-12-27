# 스켈레톤 VS 휴먼

설치 없이 브라우저에서 바로 실행되는 도트 디펜스 게임입니다. 서버 코드가 없는 정적 사이트라 Cloudflare 무료 요금제로 운영할 수 있습니다.

## 1. GitHub에 올리기

1. GitHub에서 새 저장소를 만듭니다. (예: `skeleton-vs-human`)
2. 이 폴더 **안의 내용 전체**를 올립니다. 저장소 맨 위에 `wrangler.jsonc` 와 `public` 폴더가 보여야 합니다.
   - 파일이 400개쯤이라 [GitHub Desktop](https://desktop.github.com) 이 가장 편합니다.
   - 웹 화면은 한 번에 100개까지만 올릴 수 있습니다. 웹으로 올린다면 `public/assets` 안의 폴더를 하나씩 나눠 올리세요.

## 2. Cloudflare에 연결하기

1. Cloudflare 대시보드 → **Workers & Pages** → **Create** → **Import a repository** 에서 위 저장소를 고릅니다.
2. 설정은 이렇게 둡니다.
   - Worker 이름(Project name): `skeleton-vs-human` — `wrangler.jsonc` 의 `name` 과 같아야 합니다.
   - Build command: 비워 두기
   - Deploy command: `npx wrangler deploy`
3. 배포가 끝나면 `https://skeleton-vs-human.<계정>.workers.dev` 로 접속됩니다.

그다음부터는 GitHub에 올릴 때마다 자동으로 다시 배포됩니다.

## 폴더 구조

| 위치 | 내용 |
|---|---|
| `public/index.html` | 화면 구성 |
| `public/js/game.js` | 게임 규칙과 진행 |
| `public/js/art.js` | 이미지 로딩과 도트 그리기 |
| `public/js/sound.js` | 효과음 재생 |
| `public/js/assets.js` | 이미지 목록과 프레임 정보 |
| `public/assets/ui` | 묘비 카드·나무판·뼈 체력바 같은 화면 요소 (한 요소 = 한 파일) |
| `public/assets/icons` · `items` | 아이콘 · 포션과 전리품 |
| `public/assets/units` | 유닛 동작 시트 (`fallen` 은 아군이 된 타락 유닛) |
| `public/assets/bg` · `scene` · `fx` | 배경 · 성과 건물 · 전투 이펙트 |
| `public/assets/audio/sfx` | 효과음 (소리 하나 = mp3 하나) |
| `public/assets/screens` | 메인·결과·상점·이야기 전체 화면 |

## 그림이나 소리를 바꿀 때

- 같은 이름, 같은 크기로 덮어쓰면 됩니다.
- 이미지는 브라우저에 최대 1시간 저장됩니다. 바로 확인하려면 강력 새로고침(`Ctrl`+`Shift`+`R`)을 하세요.
- `js` 나 `css` 를 고쳤다면 `public/index.html` 의 `?v=` 값과 `GAME_VERSION` 값을 새 값으로 바꿔야 반영됩니다.

## 내 컴퓨터에서 실행

`index.html` 을 더블클릭하면 글꼴이 막힐 수 있으니 아래처럼 실행하세요.

```
npm run dev
```

## 조작

- 숫자 `1`~`0`: 카드 순서대로 유닛 생산 · `Esc` / `P`: 일시정지 · `←` `→`: 넓은 전장 이동
- 진행은 브라우저에 자동 저장됩니다.
- 1-10부터 8-10까지 각 장의 보스를 처음 이기면 10골드를 줍니다. 8-10을 이기면 올 클리어입니다.

글꼴: [Galmuri](https://github.com/quiple/galmuri) (SIL OFL 1.1, `public/assets/fonts/Galmuri-LICENSE.txt`)
