/* ==========================================================================
   Handbook Mastery Panels ("완전 정복" — slamhb / pora 4-Tab Engine) + KaTeX
   ========================================================================== */

(() => {
  'use strict';

  const STUDY_DATA = {
    part0: {
      title: 'Part 00 · 완전 정복 (Classical Navigation)',
      formulas: [
        {
          name: 'Log-Odds 점유 격자 갱신',
          expr: '$$l_t(m_i) = l_{t-1}(m_i) + \\log\\frac{p(m_i\\mid z_t, x_t)}{1-p(m_i\\mid z_t, x_t)} - l_0$$',
          role: '곱셈 언더플로를 피하고 역센서 모델(inverse sensor model)을 단순 덧셈으로 누적한다.'
        },
        {
          name: 'Pure Pursuit 조향 곡률',
          expr: '$$\\kappa = \\frac{2\\sin\\alpha}{L_d}, \\quad \\omega = v\\cdot\\kappa$$',
          role: '전방 주시 거리 $L_d$가 짧으면 진동(oscillation), 길면 코너 안쪽을 자르는 corner-cutting이 발생한다.'
        }
      ],
      troubles: [
        {
          sym: '⚠ 좁은 복도에서 Pure Pursuit 주행 시 좌우로 심하게 흔들림',
          cause: '전방 주시 거리 $L_d$가 현재 주행 속도 $v$ 대비 너무 짧아 조향 게인이 과도하게 커짐.',
          fix: '속도 비례 적응형 주시 거리 $L_d = \\max(L_{\\min}, k_v v)$를 적용하고 각속도 $\\omega$에 slew-rate 제한을 건다.'
        },
        {
          sym: '⚠ 같은 모양의 복도에서 루프 클로저가 잘못 걸려 지도 전체가 뒤틀림',
          cause: 'Perceptual aliasing(시각적 유사 장소 오매칭)이 $L_2$ 최소제곱 백엔드에 단일 아웃라이어로 들어가 전역 오차를 끌어당김.',
          fix: 'Huber/Cauchy 강인 커널(M-estimator)이나 Pairwise Consistency Maximization(PCM)으로 아웃라이어 엣지를 배제한다.'
        }
      ],
      quizzes: [
        {
          q: '왜 점유 격자 지도를 확률 $p(m_i)$로 직접 곱하지 않고 로그-오즈 $l(m_i)$로 변환해 더하는가?',
          a: '확률 값 $0.001$이나 $0.999$ 근처에서 반복 곱셈을 수행하면 부동소수점 언더플로가 발생하고 정규화 상수 계산이 매 스텝 필요하다. 로그-오즈 공간에서는 베이즈 갱신이 $O(1)$ 덧셈으로 바뀌며, 필요할 때만 시그모이드 $p = 1 - \\frac{1}{1+e^l}$로 복원하면 된다.'
        },
        {
          q: 'A* 휴리스틱 $h(n)$이 허용 가능(admissible)하지 않으면 어떤 일이 발생하는가?',
          a: '실제 남은 비용보다 과대평가($h(n) > h^*(n)$)하면 탐색 속도는 빨라질 수 있으나(Weighted A*), 전역 최단 경로 보장이 깨져 불필요하게 우회하는 경로를 반환할 수 있다.'
        }
      ],
      codeTitle: 'log_odds_occupancy.py (NumPy · 16 lines)',
      code: `import numpy as np

def update_log_odds(grid_l, hits, misses, p_occ=0.75, p_free=0.30, l_min=-4.0, l_max=4.0):
    """Minimal 2D Occupancy Grid log-odds update (Elfes 1989 / Thrun 2005)."""
    l_occ = np.log(p_occ / (1.0 - p_occ))
    l_free = np.log(p_free / (1.0 - p_free))
    for (r, c) in hits:
        grid_l[r, c] = np.clip(grid_l[r, c] + l_occ, l_min, l_max)
    for (r, c) in misses:
        grid_l[r, c] = np.clip(grid_l[r, c] + l_free, l_min, l_max)
    return 1.0 / (1.0 + np.exp(-grid_l))  # posterior occupancy probability

grid = np.zeros((10, 10))
prob = update_log_odds(grid, hits=[(4, 5), (4, 6)], misses=[(4, 2), (4, 3), (4, 4)])
print("Cell (4,5) P(occ):", round(prob[4, 5], 3), "| Cell (4,3) P(occ):", round(prob[4, 3], 3))`
    },

    part1: {
      title: 'Part 01 · 완전 정복 (R2R → VLN-CE → Waypoint)',
      formulas: [
        {
          name: 'SPL (Success weighted by Path Length)',
          expr: '$$\\text{SPL} = \\frac{1}{N}\\sum_{i=1}^{N} S_i \\frac{\\ell_i}{\\max(p_i, \\ell_i)}$$',
          role: '목표 반경 도착 여부 $S_i$에 최단 거리 효율을 곱해, 무작위 탐색으로 우연히 도착한 경로를 걸러낸다.'
        },
        {
          name: 'Waypoint 후보 선택 분포',
          expr: '$$P(j \\mid I, \\mathcal{H}_k) = \\text{softmax}_j\\!\\left(s_\\theta(I, \\mathcal{H}_k, \\mathcal{C}_k[j])\\right)$$',
          role: '연속 공간에서 기하적 충돌 회피를 후보 예측기 $f_{\\text{wp}}$에 넘겨, 정책의 탐색 지평선을 10배 이상 압축한다.'
        }
      ],
      troubles: [
        {
          sym: '⚠ VLN-CE에서 문틀(doorframe)을 통과하지 못하고 제자리 회전 반복',
          cause: '15° 이산 회전과 0.25m 전진 조합이 좁은 문 폭과 미세하게 어긋나 충돌 슬라이딩이 막힘.',
          fix: '후보 웨이포인트 예측기(Waypoint Models) + 저수준 장애물 회피 컨트롤러로 계층을 분리한다.'
        },
        {
          sym: '⚠ R2R 학습셋(Val-Seen) SR은 75%인데 Val-Unseen에서 45%로 급락',
          cause: '소규모 Matterport3D 건물 61채의 시각적 배경과 최단경로 패턴에 정책이 과적합됨.',
          fix: '환경 드롭아웃·합성 데이터 증강(Speaker-Follower/Prevalent) 또는 사전학습 VLM 백본을 도입한다.'
        }
      ],
      quizzes: [
        {
          q: 'SPL 지표만 높으면 에이전트가 자연어 지시를 충실히 따랐다고 볼 수 있는가?',
          a: '아니다. SPL은 최종 목적지 반경(보통 3m) 도달과 최단거리 비율만 본다. 지시가 "거실을 돌아서 부엌으로"였는데 복도로 질러가도 SPL은 1.0이 나올 수 있다. 경로 정렬 충실도를 보려면 RxR의 nDTW/sDTW가 필요하다.'
        }
      ],
      codeTitle: 'spl_metric.py (Python · 14 lines)',
      code: `def compute_spl(episodes):
    """episodes: list of dicts with keys 'success' (0/1), 'shortest_len', 'agent_len'."""
    total = 0.0
    for ep in episodes:
        if ep["success"]:
            denom = max(ep["agent_len"], ep["shortest_len"], 1e-6)
            total += ep["shortest_len"] / denom
    return total / max(len(episodes), 1)

sample = [
    {"success": 1, "shortest_len": 10.0, "agent_len": 10.5},  # clean path
    {"success": 1, "shortest_len": 10.0, "agent_len": 25.0},  # heavy wandering
    {"success": 0, "shortest_len": 8.0,  "agent_len": 12.0},  # failed
]
print(f"SR: {sum(e['success'] for e in sample)/len(sample):.2f} | SPL: {compute_spl(sample):.3f}")`
    },

    part2: {
      title: 'Part 02 · 완전 정복 (VLA 촉진 → Navigation Action 서베이)',
      formulas: [
        {
          name: 'VLFM 프론티어 가치 스코어',
          expr: '$$V(f_k) = \\cos\\!\\left(\\phi_{\\text{img}}(o_t),\\, \\phi_{\\text{txt}}(g)\\right)$$',
          role: '추가 학습 없이 VLM의 시각-언어 유사도를 2D 점유 지도의 미탐색 경계에 투영한다.'
        },
        {
          name: 'Omni-Modal VLA 액션 청크',
          expr: '$$p_\\theta(a_{t:t+H-1} \\mid o_{t-k:t}, g_m), \\quad g_m \\subseteq \\{I, o_g, \\mathbf{p}_g\\}$$',
          role: '조작 VLA의 Action Chunking을 내비게이션으로 이식해 임의 목표 모달리티를 단일 백본으로 통합한다.'
        },
        {
          name: '완료 플래그 분리 웨이포인트 (OmniNav)',
          expr: '$$\\mathbf{w}_t^{(i)} = \\left(x^{(i)},\\, y^{(i)},\\, \\sin\\theta^{(i)},\\, \\cos\\theta^{(i)},\\, c^{(i)}\\right)$$',
          role: '연속 궤적 좌표와 이진 목표 완료 플래그 $c^{(i)}\\in\\{0,1\\}$을 분리해 비종료 대기 표현의 구조적 토대를 연다.'
        }
      ],
      troubles: [
        {
          sym: '⚠ 비디오 기반 VLA가 30초 이상 주행하면 추론 속도가 급격히 느려지거나 OOM 발생',
          cause: '프레임당 수백 개의 비전 토큰이 선형 누적되어 Self-Attention 연산량이 $O(T^2)$로 폭발함(무제한 누적 히스토리의 병목).',
          fix: 'Uni-NaVid의 온라인 시공간 토큰 병합(online token merging)이나 슬라이딩 윈도우 + 압축 메모리를 사용한다.'
        },
        {
          sym: '⚠ 4족 보행 로봇에 VLA 저수준 속도 명령을 직접 연결했더니 계단·문턱에서 전복',
          cause: 'VLM이 로봇 동역학·발 디딤 안정성을 알지 못한 채 급격한 회전/전진 명령을 출력.',
          fix: 'NaVILA처럼 VLA는 중간 이동 명령("앞으로 75cm")만 내리고, 저수준 보행 RL 정책이 관절 토크를 책임진다.'
        }
      ],
      quizzes: [
        {
          q: '조작 VLA(RT-2 · OpenVLA · Diffusion Policy · π₀)의 어떤 방법론적 요소가 2024–2026 VLN의 액션 공간을 분화시켰는가?',
          a: '① RT-2/OpenVLA의 이산 토큰화는 NaVid·NaVILA·JanusVLN·ActiveVLN 같은 이산 원시·중간 언어 명령 VLN으로, ② ACT/Diffusion Policy의 Action Chunking·RHC는 OmniVLA·OmniNav의 연속 상대 웨이포인트 청크로, ③ π₀/π₀.₅의 연속 Action Expert와 Slow-Fast 분리는 DualVLN 같은 비동기 System 2/1 구조로 직결되었다.'
        },
        {
          q: 'Mobility VLA처럼 환경 투어 영상을 Long-Context VLM에 통째로 넣는 방식의 강점과 한계는?',
          a: '강점은 별도 3D 재구성 없이도 "아까 지나친 노란 포스터 옆" 같은 멀티모달·장거리 질의를 즉시 매칭할 수 있다는 점이다. 한계는 사전 투어 영상이 없는 완전히 처음 가는(unseen) 환경이나, 투어 이후 물체가 바뀐 동적 환경에는 바로 적용하기 어렵다는 점이다.'
        }
      ],
      codeTitle: 'vlfm_frontier_score.py (NumPy · 15 lines)',
      code: `import numpy as np

def rank_frontiers(frontier_img_embs, goal_txt_emb, distances, alpha=0.15):
    """Select best exploration frontier balancing VLM semantic similarity & travel cost."""
    img_norm = frontier_img_embs / np.linalg.norm(frontier_img_embs, axis=1, keepdims=True)
    txt_norm = goal_txt_emb / np.linalg.norm(goal_txt_emb)
    sim = img_norm @ txt_norm
    score = sim - alpha * distances  # penalize very far frontiers
    return int(np.argmax(score)), score

rng = np.random.default_rng(7)
best_idx, scores = rank_frontiers(rng.normal(size=(4, 16)), rng.normal(size=16), np.array([2.0, 5.5, 1.5, 4.0]))
print("Best frontier:", best_idx, "| scores:", np.round(scores, 3))`
    },

    part3: {
      title: 'Part 03 · 완전 정복 (Slow-Fast · Dual Memory · Map)',
      formulas: [
        {
          name: '비동기 큐 무정지 조건',
          expr: '$$L_{\\text{VLM}} \\le H_{\\text{chunk}} \\implies \\text{Idle Ratio} = 0\\%$$',
          role: '추론 지연 $L_{\\text{VLM}}$이 청크 길이 $H_{\\text{chunk}}$를 넘지 않아야 System 1이 멈추지 않는다.'
        },
        {
          name: 'JanusVLN 이중 암묵 메모리',
          expr: '$$M_t = \\left(M_t^{\\text{sem}}(o_t^{\\text{rgb}}),\\; M_t^{\\text{spa}}(o_t^{\\text{3D}}, \\Delta T_t)\\right)$$',
          role: '시각 의미와 3D 상대 기하를 별도 메모리 경로로 유지해 VLM의 공간 추론 손실을 방지한다.'
        }
      ],
      troubles: [
        {
          sym: '⚠ Dual-System 비동기 모드인데도 좁은 갈림길에서 코너를 지나쳐 버림(Overshoot)',
          cause: 'VLM 지연 $L_{\\text{VLM}}$ 동안 로봇이 $v \\cdot L_{\\text{VLM}}$만큼 이미 전진해, 새로 도착한 목표 $z_{\\text{goal}}$가 낡은 위치 기준임.',
          fix: '타임스탬프 $\\Delta\\tau$ 기준 상대 포즈 변환으로 목표를 현재 로봇 좌표계로 재투영하거나, 갈림길 근처에서 $v$를 감속한다.'
        },
        {
          sym: '⚠ 모방학습(BC)만으로 학습한 VLN 정책이 한 번 복도를 잘못 들면 영원히 복구 못 함',
          cause: '전문가 데이터에는 "잘못 든 복도에서 돌아 나오는" 복구 궤적이 없어 분포 외(OOD) 상태에 빠짐.',
          fix: 'OmniNav의 능동 탐색(Prospective Exploration)이나 ActiveVLN의 멀티턴 RL 후학습으로 복구 행동을 학습한다.'
        }
      ],
      quizzes: [
        {
          q: 'JanusVLN은 왜 의미(Semantics)와 공간성(Spatiality)을 하나의 Transformer 히든 상태에 합치지 않고 분리하는가?',
          a: '사전학습 VLM의 비전 인코더(CLIP/SigLIP 계열)는 "무엇인가(의미)"에 불변성을 갖도록 학습되어 거리·각도 같은 3D 기하 정보가 압축 과정에서 소실된다. 공간 메모리를 분리하면 기하 정밀도를 유지한 채 VLM의 언어 추론과 결합할 수 있다.'
        }
      ],
      codeTitle: 'async_chunk_queue.py (Python · 17 lines)',
      code: `def simulate_dual_system(latency_s=1.2, chunk_s=1.5, speed_mps=0.7):
    """Compute effective speed, stall ratio, and stale-observation drift."""
    stall_s = max(0.0, latency_s - chunk_s)
    cycle_s = max(latency_s, chunk_s)
    idle_ratio = stall_s / cycle_s
    eff_speed = speed_mps * (1.0 - idle_ratio)
    overshoot_drift_m = speed_mps * latency_s
    return {"eff_speed": round(eff_speed, 2), "idle_pct": round(idle_ratio * 100, 1), "drift_m": round(overshoot_drift_m, 2)}

for lat in (0.6, 1.2, 2.0):
    print(f"L={lat}s ->", simulate_dual_system(latency_s=lat, chunk_s=1.5, speed_mps=0.8))`
    },

    part4: {
      title: 'Part 04 · 완전 정복 (Persistent Memory & 4D Worlds)',
      formulas: [
        {
          name: '4D Belief 베이지안 갱신',
          expr: '$$b_t(m_t) \\propto p(o_t\\mid x_t, m_t)\\int p(m_t\\mid m_{t-1}) b_{t-1}(m_{t-1})\\,dm_{t-1}$$',
          role: '정적 지도 가정($m_t = m_{t-1}$)을 깨고, 시간이 지나며 변하는 통로·물체 상태를 확률적으로 갱신한다.'
        },
        {
          name: '선택적 망각 게이트 (MOON)',
          expr: '$$h_t^{\\text{mem}} = (1 - \\gamma_t)\\odot h_{t-1}^{\\text{mem}} + \\gamma_t \\odot \\psi(o_t, x_t)$$',
          role: '오래되었거나 현재 경로와 모순되는 기억에 높은 망각 가중치 $\\gamma_t$를 주어 메모리 오염을 막는다.'
        }
      ],
      troubles: [
        {
          sym: '⚠ 장기 주행 후 RAG/벡터 메모리에서 엉뚱한 과거 방 사진이 검색됨',
          cause: '시각 임베딩만 유사하고 위치·시간 정보가 약해, 어제 방문한 다른 층의 비슷한 복도가 상위 랭크됨.',
          fix: 'ReMEmbR처럼 타임스탬프와 위상/공간 좌표를 함께 색인하고, 최근 관측과 모순되는 노드의 신뢰도를 감쇠시킨다.'
        }
      ],
      quizzes: [
        {
          q: 'IVLN처럼 같은 건물에서 에피소드를 반복할 때, 무조건 모든 과거 프레임을 다 저장하면 왜 오히려 성능이 떨어질 수 있는가?',
          a: '① 검색 공간이 커져 유사 장면 오매칭(perceptual aliasing)이 늘고, ② 문이 닫히거나 의자가 옮겨진 4D 변화가 생겼을 때 낡은 기억이 최신 관측을 덮어쓰기 때문이다. 그래서 MOON 같은 선택적 망각과 4D Belief 갱신이 필요하다.'
        }
      ],
      codeTitle: 'belief_4d_decay.py (NumPy · 15 lines)',
      code: `import numpy as np

def update_door_belief(p_open_prev, obs_open=False, p_stay=0.92, sens_acc=0.90):
    """1D 4D-Belief update for a door that may change state between episodes."""
    # Prediction step: Markov state transition p(m_t | m_{t-1})
    p_pred = p_open_prev * p_stay + (1.0 - p_open_prev) * (1.0 - p_stay)
    # Measurement update: p(o_t | m_t)
    like_open = sens_acc if obs_open else (1.0 - sens_acc)
    like_closed = (1.0 - sens_acc) if obs_open else sens_acc
    num = p_pred * like_open
    return num / (num + (1.0 - p_pred) * like_closed)

p = 0.95  # Day 1: remembered open shortcut
for step in range(1, 4):
    p = update_door_belief(p, obs_open=False)  # Day 2: observed closed!
    print(f"Obs {step} (closed) -> P(open) = {p:.3f}")`
    },

    part5: {
      title: 'Part 05 · 완전 정복 (Embodied Gap · Diagnostics · Waiting)',
      formulas: [
        {
          name: 'Embodied Gap 이중 분포 이동',
          expr: '$$P_{\\text{real}}(o\\mid s)\\neq P_{\\text{sim}}(o\\mid s), \\quad T_{\\text{real}}(s\'\\mid s,a)\\neq T_{\\text{sim}}(s\'\\mid s,a)$$',
          role: '시각 격차(조명·FOV·흔들림)와 물리 격차(미끄러짐·동역학)가 곱해져 실세계 성공률을 떨어뜨린다.'
        },
        {
          name: '액션 청크 위상 드리프트',
          expr: '$$\\text{drift}(L_{\\text{VLM}}) \\approx \\int_{t_0}^{t_0+L_{\\text{VLM}}} v(\\tau)\\,d\\tau$$',
          role: '추론 지연 동안 로봇이 이동한 거리만큼 다음 청크의 시작 위상이 어긋난다(PACE · LiveVLN).'
        },
        {
          name: '비종료 대기(WAIT) vs 목표 종료(STOP) 분리',
          expr: '$$\\text{WAIT}: (\\|\\Delta\\mathbf{p}\\|<\\epsilon_p,\\; c_{\\text{done}}=0) \\;\\neq\\; \\text{STOP}: (c_{\\text{done}}=1)$$',
          role: '물리적 정지와 에피소드 종료를 분리해야 보행자·차량·엘리베이터 앞 대기 후 주행을 재개할 수 있다.'
        }
      ],
      troubles: [
        {
          sym: '⚠ Full-Chunk 모방학습 정책이 목표 근처를 지나치며 멈추지 않음 (No-Stop 실패)',
          cause: '청크 실행 중 미세한 드리프트로 전문가 궤적 밖 상태에 놓여, STOP 토큰의 학습 지지(support)를 벗어남(X-Fly).',
          fix: 'Recovery DAgger로 드리프트 상태에서의 복구 청크와 목표 반경 진입 시 명시적 Bernoulli STOP 헤드를 함께 학습한다.'
        },
        {
          sym: '⚠ 복도 갈림길에서 "두 번째 왼쪽" 지시를 첫 번째 문으로 오판',
          cause: '시야각과 지연 프레임 때문에 언어 구절과 분기점 간 Instruction-Action Binding이 어긋남(NavBind).',
          fix: '분기점 전후의 의미 진행도(Progress-Think)를 명시적으로 추적하고 갈림길 진입 전 감속한다.'
        },
        {
          sym: '⚠ 복도에서 보행자나 닫힌 엘리베이터를 만나자마자 에피소드가 실패로 종료됨',
          cause: '이산 VLN 액션 공간에 WAIT 토큰이 없어 정지 의도가 STOP(목표 완료)과 결합되어 조기 종료를 유발함.',
          fix: 'OmniNav처럼 완료 플래그 $c$를 액션 궤적과 분리하고, VLM-Social-Nav·HA-VLN 2.0 계열의 문맥적 대기 데이터를 함께 학습한다.'
        }
      ],
      quizzes: [
        {
          q: '실세계 배포 전 벤치마크 평가에서 단일 SR/SPL 숫자만으로는 부족한 이유는?',
          a: 'SR 50%라는 숫자만으로는 시각 인식(VLN-PE)이 깨진 것인지, 갈림길 바인딩(NavBind)이 틀린 것인지, 청크 위상 지연(PACE) 때문인지 알 수 없다. Where Did It Go Wrong?(ACL 2026)처럼 능력별 실패 귀인(Capability Attribution)을 해야 개선 지점이 보인다.'
        }
      ],
      codeTitle: 'capability_attribution.py (Python · 16 lines)',
      code: `from collections import Counter

def summarize_failure_attribution(logs):
    """Aggregate capability-level failure attribution across real/sim rollouts."""
    counts = Counter(log["root_capability"] for log in logs if not log["success"])
    total_fail = sum(counts.values())
    return {k: f"{v}/{total_fail} ({v/total_fail*100:.0f}%)" for k, v in counts.most_common()}

rollouts = [
    {"success": False, "root_capability": "fork_binding"},
    {"success": False, "root_capability": "chunk_phase_lag"},
    {"success": False, "root_capability": "fork_binding"},
    {"success": False, "root_capability": "embodied_fov_gap"},
    {"success": True,  "root_capability": None},
]
print("Failure breakdown:", summarize_failure_attribution(rollouts))`
    }
  };

  function renderMath(root) {
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(root || document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }

  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  const IS_EN = document.documentElement.lang === 'en';

  function buildPanel(el, key) {
    const data = STUDY_DATA[key];
    if (!data) return;

    const tabs = [
      { id: 'formulas', label: IS_EN ? `Core Equations (${data.formulas.length})` : `핵심 수식 (${data.formulas.length})` },
      { id: 'troubles', label: IS_EN ? `Troubleshooting (${data.troubles.length})` : `디버깅 가이드 (${data.troubles.length})` },
      { id: 'quizzes', label: IS_EN ? `Self-Check (${data.quizzes.length})` : `자가 점검 (${data.quizzes.length})` },
      { id: 'code', label: IS_EN ? 'Mini Lab (Python)' : '미니 코드' }
    ];

    const panelTitle = IS_EN ? data.title.replace('완전 정복', 'Mastery Panel') : data.title;

    el.innerHTML = `
      <div class="study-head">
        <div class="study-title"><span>◈</span><span>${panelTitle}</span></div>
        <div class="study-tabs" role="tablist">
          ${tabs.map((t, i) => `<button class="study-tab${i === 0 ? ' active' : ''}" type="button" data-stab="${t.id}">${t.label}</button>`).join('')}
        </div>
      </div>
      <div class="study-body"></div>
    `;

    const body = el.querySelector('.study-body');

    function showTab(tabId) {
      el.querySelectorAll('.study-tab').forEach(b => b.classList.toggle('active', b.getAttribute('data-stab') === tabId));

      if (tabId === 'formulas') {
        body.innerHTML = `
          <div class="formula-grid">
            ${data.formulas.map(f => `
              <div class="formula-card">
                <div class="formula-name">${f.name}</div>
                <div class="formula-expr">${f.expr}</div>
                <div class="formula-role">${f.role}</div>
              </div>
            `).join('')}
          </div>
        `;
      } else if (tabId === 'troubles') {
        body.innerHTML = `
          <div class="trouble-list">
            ${data.troubles.map(t => `
              <div class="trouble-card">
                <div class="trouble-sym">${t.sym}</div>
                <div class="trouble-meta">
                  <div><strong>원인:</strong> ${t.cause}</div>
                  <div><strong>해결:</strong> ${t.fix}</div>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      } else if (tabId === 'quizzes') {
        body.innerHTML = `
          <div class="mini-qa-list">
            ${data.quizzes.map(q => `
              <details class="mini-qa">
                <summary>${q.q}</summary>
                <p>${q.a}</p>
              </details>
            `).join('')}
          </div>
        `;
      } else if (tabId === 'code') {
        body.innerHTML = `
          <div class="code-card">
            <div class="code-card-head">
              <span>${data.codeTitle}</span>
              <button class="code-copy-btn" type="button">${IS_EN ? 'Copy' : '복사'}</button>
            </div>
            <pre><code>${escapeHtml(data.code)}</code></pre>
          </div>
        `;
        const copyBtn = body.querySelector('.code-copy-btn');
        copyBtn.addEventListener('click', () => {
          navigator.clipboard?.writeText(data.code).then(() => {
            copyBtn.textContent = IS_EN ? 'Copied ✓' : '복사됨 ✓';
            setTimeout(() => (copyBtn.textContent = IS_EN ? 'Copy' : '복사'), 1400);
          });
        });
      }

      renderMath(body);
    }

    el.querySelectorAll('.study-tab').forEach(btn => {
      btn.addEventListener('click', () => showTab(btn.getAttribute('data-stab')));
    });

    showTab('formulas');
  }

  function init() {
    document.querySelectorAll('.study-panel[data-study]').forEach(el => {
      buildPanel(el, el.getAttribute('data-study'));
    });
    renderMath(document.body);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(init, 60));
  } else {
    setTimeout(init, 60);
  }
  window.addEventListener('load', () => renderMath(document.body));
})();
