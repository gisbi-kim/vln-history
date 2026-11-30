/* ==========================================================================
   VLN Research Essay — Interactive Logic
   ========================================================================== */

(() => {
  'use strict';

  const IS_EN = document.documentElement.lang === 'en';
  const PART_LABELS_EN = {
    p0: 'Part 0 · Classics',
    p1: 'Part 1 · Origins',
    p2: 'Part 2 · VLA',
    p3: 'Part 3 · Architecture',
    p4: 'Part 4 · Memory',
    p5: 'Part 5 · Real-World'
  };

  /* ------------------------------------------------------------------------
     1. 24 Milestone Papers (Published & Public Preprints, 2018–2026)
     ------------------------------------------------------------------------ */
  const PAPERS = [
    // Part 0: Classical Robot Navigation (1968-2016)
    {
      id: 'astar',
      short: 'A* Search',
      title: 'A Formal Basis for the Heuristic Determination of Minimum Cost Paths',
      year: 1968,
      venue: 'IEEE TSSC 1968',
      authors: 'Peter E. Hart, Nils J. Nilsson, Bertram Raphael',
      part: 'p0',
      partLabel: '0부 고전',
      track: 0,
      why: 'Shakey the Robot 프로젝트에서 탄생한 휴리스틱 기반 최단 경로 탐색의 원형.',
      url: 'https://doi.org/10.1109/TSSC.1968.300136'
    },
    {
      id: 'occupancy-grids',
      short: 'Occupancy Grids',
      title: 'Using Occupancy Grids for Mobile Robot Perception and Navigation',
      year: 1989,
      venue: 'IEEE Computer 1989',
      authors: 'Alberto Elfes',
      part: 'p0',
      partLabel: '0부 고전',
      track: 0,
      why: '노이즈가 있는 거리 센서 관측을 확률적 2D 점유 격자 지도로 통합하는 표준 표상을 확립.',
      url: 'https://doi.org/10.1109/2.30720'
    },
    {
      id: 'ssh',
      short: 'SSH (Kuipers)',
      title: 'The Spatial Semantic Hierarchy (1991 / 2000)',
      year: 2000,
      venue: 'Artificial Intelligence 2000',
      authors: 'Benjamin Kuipers (w/ Yung-Tai Byun, 1991)',
      part: 'p0',
      partLabel: '0부 고전',
      track: 3,
      why: '감각→제어→위상→기하의 4계층 공간 표상을 제안해 현대 VLN 메모리 구조의 사상적 뿌리가 됨.',
      url: 'https://doi.org/10.1016/S0004-3702(00)00017-5'
    },
    {
      id: 'probabilistic-robotics',
      short: 'Probabilistic Robotics',
      title: 'Probabilistic Robotics (w/ Pure Pursuit, Amidi & Thorpe 1991)',
      year: 2005,
      venue: 'MIT Press 2005',
      authors: 'Sebastian Thrun, Wolfram Burgard, Dieter Fox',
      part: 'p0',
      partLabel: '0부 고전',
      track: 0,
      why: '베이즈 필터·파티클 필터·SLAM을 통합해 불확실한 물리 세계에서의 확률적 내비게이션 문법을 완성.',
      url: 'https://mitpress.mit.edu/9780262201629/probabilistic-robotics/'
    },
    {
      id: 'slam-survey-2016',
      short: 'SLAM Survey',
      title: 'Past, Present, and Future of Simultaneous Localization and Mapping: Toward the Robust-Perception Age',
      year: 2016,
      venue: 'IEEE T-RO 2016',
      authors: 'Cesar Cadena, Luca Carlone, Davide Scaramuzza, John J. Leonard 외',
      part: 'p0',
      partLabel: '0부 고전',
      track: 0,
      why: '기하학적 SLAM의 성숙을 정리하고 시맨틱·의미 기반 공간 이해로의 다음 전환을 예고.',
      url: 'https://doi.org/10.1109/TRO.2016.2624754'
    },

    // Part 1: Foundations (2018-2021)
    {
      id: 'r2r',
      short: 'R2R',
      title: 'Vision-and-Language Navigation: Interpreting Visually-Grounded Navigation Instructions in Real Environments',
      year: 2018,
      venue: 'CVPR 2018',
      authors: 'Peter Anderson, Qi Wu, Anton van den Hengel 외',
      part: 'p1',
      partLabel: '1부 기원',
      track: 0,
      why: 'Matterport3D 파노라마 그래프 위에서 VLN 문제를 최초로 정식화한 출발점.',
      url: 'https://openaccess.thecvf.com/content_cvpr_2018/html/Anderson_Vision-and-Language_Navigation_Interpreting_CVPR_2018_paper.html'
    },
    {
      id: 'eval-nav',
      short: 'Eval / SPL',
      title: 'On Evaluation of Embodied Navigation Agents',
      year: 2018,
      venue: 'arXiv 2018',
      authors: 'Peter Anderson, Angel Chang, Vladlen Koltun, Jitendra Malik 외',
      part: 'p1',
      partLabel: '1부 기원',
      track: 0,
      why: '성공률과 최단 경로 효율을 함께 재는 SPL 지표와 평가 프로토콜을 표준화.',
      url: 'https://arxiv.org/abs/1807.06757'
    },
    {
      id: 'vln-ce',
      short: 'VLN-CE',
      title: 'Beyond the Nav-Graph: Vision-and-Language Navigation in Continuous Environments',
      year: 2020,
      venue: 'ECCV 2020',
      authors: 'Jacob Krantz, Erik Wijmans, Dhruv Batra, Stefan Lee 외',
      part: 'p1',
      partLabel: '1부 기원',
      track: 0,
      why: '이산 그래프 순간이동을 없애고 연속 3D 공간으로 내려오며 현실 난이도를 드러냄.',
      url: 'https://www.ecva.net/papers/eccv_2020/papers_ECCV/html/6018_ECCV_2020_paper.php'
    },
    {
      id: 'rxr',
      short: 'RxR',
      title: 'Room-Across-Room: Multilingual Vision-and-Language Navigation with Dense Spatiotemporal Grounding',
      year: 2020,
      venue: 'EMNLP 2020',
      authors: 'Alexander Ku, Peter Anderson, Jason Baldridge 외',
      part: 'p1',
      partLabel: '1부 기원',
      track: 0,
      why: '다국어 지시와 시선-위치 밀집 정렬을 도입해 최단 경로 편향을 완화.',
      url: 'https://aclanthology.org/2020.emnlp-main.356/'
    },
    {
      id: 'waypoint',
      short: 'Waypoint',
      title: 'Waypoint Models for Instruction-Guided Navigation in Continuous Environments',
      year: 2021,
      venue: 'ICCV 2021',
      authors: 'Jacob Krantz, Aaron Gokaslan, Dhruv Batra, Stefan Lee 외',
      part: 'p1',
      partLabel: '1부 기원',
      track: 2,
      why: '연속 공간에서 후보 웨이포인트 예측 + 고수준 선택이라는 계층 구조를 정립.',
      url: 'https://openaccess.thecvf.com/content/ICCV2021/html/Krantz_Waypoint_Models_for_Instruction-Guided_Navigation_in_Continuous_Environments_ICCV_2021_paper.html'
    },

    // Part 2: Manipulation VLA Catalysts & Navigation VLA (2023-2026)
    {
      id: 'rt1-rt2',
      short: 'RT-1 / RT-2',
      title: 'RT-1 (RSS 2023) & RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control',
      year: 2023,
      venue: 'RSS / CoRL 2023',
      authors: 'Anthony Brohan, Brianna Zitkovich, Karol Hausman, Sergey Levine 외',
      part: 'p2',
      partLabel: '2부 VLA',
      track: 1,
      why: '7-DoF 연속 행동을 256-bin 텍스트 토큰으로 이산화해 VLM 자기회귀로 제어하는 VLA 원형을 열며 VLN 파인튜닝 물결을 촉진.',
      url: 'https://proceedings.mlr.press/v229/zitkovich23a.html'
    },
    {
      id: 'diffusion-act',
      short: 'Diffusion Policy / ACT',
      title: 'Diffusion Policy (RSS 2023) & ACT: Action Chunking with Transformers',
      year: 2023,
      venue: 'RSS 2023',
      authors: 'Cheng Chi, Shuran Song 외 · Tony Z. Zhao, Chelsea Finn 외',
      part: 'p2',
      partLabel: '2부 VLA',
      track: 1,
      why: '미래 행동 청킹(Action Chunking), Receding Horizon Control(RHC), 연속 다봉 분포 생성을 정립해 현대 VLN 웨이포인트 청크의 토대가 됨.',
      url: 'https://diffusion-policy.cs.columbia.edu/'
    },
    {
      id: 'openvla-pi0',
      short: 'OpenVLA / π₀ / π₀.₅',
      title: 'OpenVLA (CoRL 2024) · π₀ (RSS 2025) · π₀.₅ (CoRL 2025)',
      year: 2025,
      venue: 'CoRL 2024 · RSS / CoRL 2025',
      authors: 'Moo Jin Kim 외 · Kevin Black, Sergey Levine 외 (Physical Intelligence)',
      part: 'p2',
      partLabel: '2부 VLA',
      track: 1,
      why: '오픈소스 7B VLA(OpenVLA), Flow Matching 연속 Action Expert(π₀), 계층적 오픈월드 VLA(π₀.₅)로 OmniVLA·DualVLN 등 Navigation VLA 구조를 직접 촉진.',
      url: 'https://www.roboticsproceedings.org/rss21/p010.html'
    },
    {
      id: 'vlfm',
      short: 'VLFM',
      title: 'Vision-Language Frontier Maps for Zero-Shot Semantic Navigation',
      year: 2024,
      venue: 'ICRA 2024',
      authors: 'Naoki Yokoyama, Sehoon Ha, Dhruv Batra, Bernadette Bucher 외',
      part: 'p2',
      partLabel: '2부 VLA',
      track: 1,
      why: '2D 점유 지도의 프론티어에 VLM 시맨틱 점수를 얹은 Zero-Shot 탐색의 기준점.',
      url: 'https://doi.org/10.1109/ICRA57147.2024.10610712'
    },
    {
      id: 'navid',
      short: 'NaVid',
      title: 'NaVid: Video-based VLM Plans the Next Step for Vision-and-Language Navigation',
      year: 2024,
      venue: 'RSS 2024',
      authors: 'Jiazhao Zhang, Kunyu Wang, Rongtao Xu, He Wang 외',
      part: 'p2',
      partLabel: '2부 VLA',
      track: 1,
      why: '지도·오도메트리·깊이 없이 단안 RGB 비디오 스트림만으로 이산 내비게이션 액션을 직접 생성한 비디오 VLM 내비게이션의 기점.',
      url: 'https://www.roboticsproceedings.org/rss20/p041.html'
    },
    {
      id: 'mobility-vla',
      short: 'Mobility VLA',
      title: 'Mobility VLA: Multimodal Instruction Navigation with Long-Context VLMs and Topological Graphs',
      year: 2025,
      venue: 'CoRL 2024 / PMLR 2025',
      authors: 'Zhuo Xu, Dhruv Shah, Chelsea Finn, Sergey Levine, Jie Tan 외',
      part: 'p2',
      partLabel: '2부 VLA',
      track: 1,
      why: 'Long-Context VLM에 환경 투어 영상을 통째로 넣고 위상 그래프로 주행을 연결.',
      url: 'https://proceedings.mlr.press/v270/xu25b.html'
    },
    {
      id: 'uni-navid',
      short: 'Uni-NaVid',
      title: 'Uni-NaVid: A Video-based Vision-Language-Action Model for Unifying Embodied Navigation Tasks',
      year: 2025,
      venue: 'RSS 2025',
      authors: 'Jiazhao Zhang, Zhizheng Zhang, He Wang 외',
      part: 'p2',
      partLabel: '2부 VLA',
      track: 1,
      why: '단일 비디오 기반 VLA로 VLN·ObjectNav·추적 등 분절된 태스크를 통합.',
      url: 'https://www.roboticsproceedings.org/rss21/p013.html'
    },
    {
      id: 'navila',
      short: 'NaVILA',
      title: 'NaVILA: Legged Robot Vision-Language-Action Model for Navigation',
      year: 2025,
      venue: 'RSS 2025',
      authors: 'An-Chieh Cheng, Jan Kautz, Sifei Liu, Xiaolong Wang 외',
      part: 'p2',
      partLabel: '2부 VLA',
      track: 1,
      why: 'VLA의 중간 언어 명령과 RL 보행 제어를 결합해 실제 4족 로봇 VLN을 구현.',
      url: 'https://roboticsproceedings.org/rss21/p018.html'
    },
    {
      id: 'navfom',
      short: 'NavFoM',
      title: 'Embodied Navigation Foundation Model (NavFoM)',
      year: 2026,
      venue: 'ICLR 2026',
      authors: 'Jiazhao Zhang, Fei Gao, Qi Wu, Zhizheng Zhang, He Wang 외',
      part: 'p2',
      partLabel: '2부 VLA',
      track: 1,
      why: '지상·드론 등 이기종 로봇과 멀티뷰·장기 시계열을 아우르는 범용 내비게이션 파운데이션 모델.',
      url: 'https://pku-epic.github.io/NavFoM-Web/'
    },
    {
      id: 'omnivla',
      short: 'OmniVLA',
      title: 'OmniVLA: An Omni-Modal Vision-Language-Action Model for Robot Navigation',
      year: 2026,
      venue: 'ICRA 2026',
      authors: 'Noriaki Hirose, Catherine Glossop, Dhruv Shah, Sergey Levine',
      part: 'p2',
      partLabel: '2부 VLA',
      track: 1,
      why: '언어·이미지·목표 포즈 등 전방위 모달리티를 단일 Navigation VLA로 통합.',
      url: 'https://prism.robotics.princeton.edu/publications/omnivla-omni-modal-vision-language-action-model-robot-navigation'
    },

    // Part 3: Architecture & Human-Readable Maps (2025-2026)
    {
      id: 'dualvln',
      short: 'DualVLN',
      title: 'Ground Slow, Move Fast: A Dual-System Foundation Model for Generalizable Vision-and-Language Navigation',
      year: 2026,
      venue: 'ICLR 2026',
      authors: 'Meng Wei, Tai Wang, Jiangmiao Pang, Xihui Liu 외',
      part: 'p3',
      partLabel: '3부 구조·지도',
      track: 2,
      why: '느린 VLM(System 2)과 빠른 연속 제어(System 1)를 비동기로 분리한 대표 모델.',
      url: 'https://hub.hku.hk/handle/10722/375417'
    },
    {
      id: 'janusvln',
      short: 'JanusVLN',
      title: 'JanusVLN: Decoupling Semantics and Spatiality with Dual Implicit Memory for Vision-Language Navigation',
      year: 2026,
      venue: 'ICLR 2026',
      authors: 'Shuang Zeng, Shichao Xie, Xing Wei 외',
      part: 'p3',
      partLabel: '3부 구조·지도',
      track: 2,
      why: '의미(Semantics)와 공간성(Spatiality)을 이중 암묵 메모리로 분리해 공간 추론 손실을 극복.',
      url: 'https://arxiv.org/abs/2509.22548'
    },
    {
      id: 'omninav-active',
      short: 'OmniNav / ActiveVLN',
      title: 'OmniNav (ICLR 2026) & ActiveVLN (ICRA 2026)',
      year: 2026,
      venue: 'ICLR / ICRA 2026',
      authors: 'Xinda Xue 외 (OmniNav) · Zekai Zhang 외 (ActiveVLN)',
      part: 'p3',
      partLabel: '3부 구조·지도',
      track: 2,
      why: '수동적 지시 추종을 넘어 능동 탐색과 멀티턴 강화학습(RL)으로 복구 능력을 끌어올림.',
      url: 'https://arxiv.org/abs/2509.25687'
    },
    {
      id: 'flona',
      short: 'FloNa / FloVerse',
      title: 'FloNa (AAAI 2025) & FloVerse: Floor Plan-Guided Multi-Modal Navigation (CVPR 2026)',
      year: 2025,
      venue: 'AAAI 2025 · CVPR 2026',
      authors: 'Jiaxin Li, Weiqi Huang, Wei Liang 외',
      part: 'p3',
      partLabel: '3부 구조·지도',
      track: 2,
      why: '긴 언어 지시 대신 건물 평면도(Floor Plan)를 조건으로 주어 실내 주행을 안내.',
      url: 'https://ojs.aaai.org/index.php/AAAI/article/view/33601'
    },
    {
      id: 'waytrace',
      short: 'WayTrace',
      title: 'WayTrace: A Map-to-Language-to-Trace Hierarchy for Embodied Urban Navigation',
      year: 2026,
      venue: 'arXiv 2026',
      authors: 'Manthan Patel, Jonas Frey, Marco Hutter, Cesar Cadena 외',
      part: 'p3',
      partLabel: '3부 구조·지도',
      track: 2,
      why: '도심 지도→언어 지시→연속 궤적 계층으로 야외 장거리 내비게이션을 구조화.',
      url: 'https://arxiv.org/abs/2611.05129'
    },
    {
      id: 'gavln-hinav',
      short: 'GA-VLN / Hi-Nav',
      title: 'GA-VLN (CVPR 2026) & Hi-Nav: Hierarchical Map-Guided Waypoint Reasoning (ECCV 2026)',
      year: 2026,
      venue: 'CVPR / ECCV 2026',
      authors: 'J. Yang 외 (GA-VLN) · Z. Zhou, H. Fang 외 (Hi-Nav)',
      part: 'p3',
      partLabel: '3부 구조·지도',
      track: 2,
      why: '기하 인식 BEV 기반 4-액션 이산 청크(GA-VLN)와 지도 가이던스 웨이포인트→로컬 플래너 위임(Hi-Nav)이라는 두 실행 인터페이스를 대비.',
      url: 'https://openaccess.thecvf.com/'
    },

    // Part 4: Persistent Memory & 4D Worlds (2023-2026)
    {
      id: 'ivln',
      short: 'IVLN',
      title: 'Iterative Vision-and-Language Navigation',
      year: 2023,
      venue: 'CVPR 2023',
      authors: 'Jacob Krantz, Peter Anderson, Stefan Lee, Jesse Thomason 외',
      part: 'p4',
      partLabel: '4부 메모리',
      track: 3,
      why: '에피소드마다 기억을 초기화하는 관행을 깨고 반복 주행 메모리 축적 문제를 제기.',
      url: 'https://openaccess.thecvf.com/content/CVPR2023/html/Krantz_Iterative_Vision-and-Language_Navigation_CVPR_2023_paper.html'
    },
    {
      id: 'remembr',
      short: 'ReMEmbR',
      title: 'ReMEmbR: Building and Reasoning Over Long-Horizon Spatio-Temporal Memory for Robot Navigation',
      year: 2025,
      venue: 'ICRA 2025',
      authors: 'Abrar Anwar, Joydeep Biswas, Soha Pouya 외',
      part: 'p4',
      partLabel: '4부 메모리',
      track: 3,
      why: '장기 주행 관측을 시공간 벡터 메모리로 쌓고 LLM 에이전트가 검색·추론.',
      url: 'https://arxiv.org/abs/2409.13682'
    },
    {
      id: 'moon-dream',
      short: 'MOON / Dream',
      title: 'MOON (arXiv 2026) & Dream to Recall (IEEE TPAMI 2026)',
      year: 2026,
      venue: 'TPAMI / arXiv 2026',
      authors: 'Jingmeng Zhou 외 (MOON) · Yunzhe Xu 외 (Dream to Recall)',
      part: 'p4',
      partLabel: '4부 메모리',
      track: 3,
      why: '무조건 기억하지 않고 언제 잊을지(Forget) 학습하며, 상상 기반 경험 검색으로 메모리를 활용.',
      url: 'https://doi.org/10.1109/TPAMI.2026.3679426'
    },
    {
      id: 'evonav',
      short: 'EvoNav / 4D',
      title: 'EvoNav-Bench & Beyond the Remembered World: Predictive 4D Belief',
      year: 2026,
      venue: 'arXiv 2026',
      authors: 'Xilin Wang 외 · Mingjian Gao 외',
      part: 'p4',
      partLabel: '4부 메모리',
      track: 3,
      why: '정적 3D 지도를 넘어 시간에 따라 변하는 동적 4D 환경에서의 평생 내비게이션을 평가.',
      url: 'https://arxiv.org/abs/2609.08292'
    },

    // Part 5: Real-World Gap & Failure Attribution (2025-2026)
    {
      id: 'vln-pe',
      short: 'VLN-PE',
      title: 'Rethinking the Embodied Gap in Vision-and-Language Navigation: A Holistic Study',
      year: 2025,
      venue: 'ICCV 2025',
      authors: 'Liuyi Wang, Tai Wang, Jiangmiao Pang 외',
      part: 'p5',
      partLabel: '5부 현실·실패',
      track: 0,
      why: '로봇 형태·카메라 시점·조명 변화가 만드는 물리적·시각적 Embodied Gap을 체계적으로 분해.',
      url: 'https://openaccess.thecvf.com/content/ICCV2025/html/Wang_Rethinking_the_Embodied_Gap_in_Vision-and-Language_Navigation_A_Holistic_Study_ICCV_2025_paper.html'
    },
    {
      id: 'sidewalkbench',
      short: 'SidewalkBench',
      title: 'SidewalkBench: Benchmarking Visual Navigation on Urban Sidewalks (w/ HA-VLN 2.0)',
      year: 2026,
      venue: 'CoRL 2026 Spotlight',
      authors: 'Zhizheng Liu, Honglin He, Wayne Wu, Bolei Zhou 외',
      part: 'p5',
      partLabel: '5부 현실·실패',
      track: 0,
      why: '정적 실내를 넘어 보행자·교차로가 살아 움직이는 도심 보도 환경으로 시각 내비게이션 평가를 확장.',
      url: 'https://vail.cs.ucla.edu/SidewalkBench/'
    },
    {
      id: 'live-pace',
      short: 'LiveVLN / PACE',
      title: 'LiveVLN (RA-L 2026) · PACE (NeurIPS 2026) · DEHP · NavBind / Where Did It Go Wrong?',
      year: 2026,
      venue: 'RA-L / NeurIPS / ACL 2026',
      authors: 'Xiangchen Wang 외 · Junnan Nie 외 · Y. Zhao 외 · Josh Qixuan Sun 외 · Jianming Chen 외',
      part: 'p5',
      partLabel: '5부 현실·실패',
      track: 3,
      why: 'Stop-and-Go 루프, 동적 실행 지평선(DEHP), 액션 청크 위상 불일치(PACE), 갈림길 바인딩 붕괴(NavBind) 등 실세계 실행·진단 병목을 해부.',
      url: 'https://ieeexplore.ieee.org/abstract/document/11694288/'
    },
    {
      id: 'navitrace-social',
      short: 'NaviTrace / Social-Nav',
      title: 'NaviTrace (ICRA 2026) & VLM-Social-Nav (RA-L 2025)',
      year: 2026,
      venue: 'ICRA 2026 · RA-L 2025',
      authors: 'T. Windecker 외 (NaviTrace) · Daeun Song, Xuesu Xiao, Dinesh Manocha 외 (VLM-Social-Nav)',
      part: 'p5',
      partLabel: '5부 현실·실패',
      track: 3,
      why: '이미지 공간 궤적 그라운딩 평가(NaviTrace)와 보행자·차량 문맥적 양보·대기(VLM-Social-Nav)로 정적 지시 추종을 넘어선 실세계 요구 조건을 제시.',
      url: 'https://doi.org/10.1109/LRA.2024.3511409'
    }
  ];

  /* ------------------------------------------------------------------------
     2. Interactive 4-Track Evolution Tree SVG
     ------------------------------------------------------------------------ */
  const TREE_NODES = [
    // Track 0: Problem & Benchmarks (y = 66)
    { id: 'r2r', x: 80, y: 66, w: 80, label: 'R2R', sub: '2018', color: 'var(--accent)', section: '#part-1' },
    { id: 'vln-ce', x: 205, y: 66, w: 90, label: 'VLN-CE', sub: '2020', color: 'var(--accent)', section: '#part-1' },
    { id: 'rxr', x: 315, y: 66, w: 76, label: 'RxR', sub: '2020', color: 'var(--accent)', section: '#part-1' },
    { id: 'vln-pe', x: 640, y: 66, w: 92, label: 'VLN-PE', sub: '2025', color: 'var(--accent)', section: '#part-5' },
    { id: 'sidewalkbench', x: 835, y: 66, w: 126, label: 'SidewalkBench', sub: '2026', color: 'var(--accent)', section: '#part-5' },

    // Track 1: Foundation & VLA (y = 146)
    { id: 'rt1-rt2', x: 382, y: 146, w: 102, label: 'RT-2 / π₀', sub: '2023–25', color: 'var(--teal)', section: '#part-2-actions' },
    { id: 'vlfm', x: 500, y: 146, w: 82, label: 'VLFM', sub: '2024', color: 'var(--teal)', section: '#part-2' },
    { id: 'mobility-vla', x: 615, y: 146, w: 112, label: 'Mobility VLA', sub: '2025', color: 'var(--teal)', section: '#part-2' },
    { id: 'navila', x: 732, y: 146, w: 84, label: 'NaVILA', sub: '2025', color: 'var(--teal)', section: '#part-2' },
    { id: 'omnivla', x: 848, y: 146, w: 100, label: 'OmniVLA', sub: '2026', color: 'var(--teal)', section: '#part-2' },

    // Track 2: Architecture & Maps (y = 226)
    { id: 'waypoint', x: 315, y: 226, w: 96, label: 'Waypoint', sub: '2021', color: 'var(--indigo)', section: '#part-1' },
    { id: 'flona', x: 525, y: 226, w: 78, label: 'FloNa', sub: '2025', color: 'var(--indigo)', section: '#part-3' },
    { id: 'dualvln', x: 632, y: 226, w: 88, label: 'DualVLN', sub: '2026', color: 'var(--indigo)', section: '#part-3' },
    { id: 'janusvln', x: 742, y: 226, w: 92, label: 'JanusVLN', sub: '2026', color: 'var(--indigo)', section: '#part-3' },
    { id: 'waytrace', x: 852, y: 226, w: 92, label: 'WayTrace', sub: '2026', color: 'var(--indigo)', section: '#part-3' },

    // Track 3: Memory & Real Execution (y = 306)
    { id: 'ivln', x: 420, y: 306, w: 80, label: 'IVLN', sub: '2023', color: 'var(--amber)', section: '#part-4' },
    { id: 'remembr', x: 545, y: 306, w: 96, label: 'ReMEmbR', sub: '2025', color: 'var(--amber)', section: '#part-4' },
    { id: 'evonav', x: 685, y: 306, w: 108, label: 'EvoNav / 4D', sub: '2026', color: 'var(--amber)', section: '#part-4' },
    { id: 'live-pace', x: 835, y: 306, w: 126, label: 'LiveVLN / PACE', sub: '2026', color: 'var(--amber)', section: '#part-5' }
  ];

  const TREE_EDGES = [
    ['r2r', 'vln-ce'],
    ['vln-ce', 'rxr'],
    ['vln-ce', 'waypoint'],
    ['rxr', 'vln-pe'],
    ['vln-pe', 'sidewalkbench'],
    ['rt1-rt2', 'vlfm'],
    ['vlfm', 'mobility-vla'],
    ['mobility-vla', 'navila'],
    ['navila', 'omnivla'],
    ['waypoint', 'flona'],
    ['flona', 'dualvln'],
    ['dualvln', 'janusvln'],
    ['janusvln', 'waytrace'],
    ['ivln', 'remembr'],
    ['remembr', 'evonav'],
    ['evonav', 'live-pace']
  ];

  function renderEvolutionTree() {
    const svg = document.getElementById('evolution-svg');
    if (!svg) return;
    const ns = 'http://www.w3.org/2000/svg';
    svg.innerHTML = '';

    const years = [
      { y: '2018', x: 80 },
      { y: '2020', x: 205 },
      { y: '2021', x: 315 },
      { y: '2023', x: 420 },
      { y: '2024', x: 495 },
      { y: '2025', x: 632 },
      { y: '2026', x: 835 }
    ];

    years.forEach(yr => {
      const line = document.createElementNS(ns, 'line');
      line.setAttribute('x1', yr.x);
      line.setAttribute('y1', 22);
      line.setAttribute('x2', yr.x);
      line.setAttribute('y2', 340);
      line.setAttribute('stroke', 'var(--border)');
      line.setAttribute('stroke-dasharray', '3 4');
      svg.appendChild(line);

      const text = document.createElementNS(ns, 'text');
      text.setAttribute('x', yr.x);
      text.setAttribute('y', 15);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('fill', 'var(--ink-subtle)');
      text.setAttribute('font-family', 'var(--font-mono)');
      text.setAttribute('font-size', '11');
      text.textContent = yr.y;
      svg.appendChild(text);
    });

    const nodeMap = Object.fromEntries(TREE_NODES.map(n => [n.id, n]));
    TREE_EDGES.forEach(([a, b]) => {
      const n1 = nodeMap[a];
      const n2 = nodeMap[b];
      if (!n1 || !n2) return;
      const path = document.createElementNS(ns, 'path');
      const midX = (n1.x + n2.x) / 2;
      path.setAttribute('d', `M ${n1.x} ${n1.y} C ${midX} ${n1.y}, ${midX} ${n2.y}, ${n2.x} ${n2.y}`);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', 'var(--border)');
      path.setAttribute('stroke-width', '1.6');
      svg.appendChild(path);
    });

    TREE_NODES.forEach(n => {
      const g = document.createElementNS(ns, 'g');
      g.setAttribute('class', 'tree-node');
      g.setAttribute('data-id', n.id);
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', `${n.label} (${n.sub})`);

      const h = 34;
      const rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', n.x - n.w / 2);
      rect.setAttribute('y', n.y - h / 2);
      rect.setAttribute('width', n.w);
      rect.setAttribute('height', h);
      rect.setAttribute('rx', 7);
      rect.setAttribute('fill', 'var(--surface)');
      rect.setAttribute('stroke', n.color);
      rect.setAttribute('stroke-width', '1.5');
      g.appendChild(rect);

      const label = document.createElementNS(ns, 'text');
      label.setAttribute('x', n.x);
      label.setAttribute('y', n.y + 4);
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('fill', 'var(--ink)');
      label.setAttribute('font-family', 'var(--font-mono)');
      label.setAttribute('font-size', '11');
      label.setAttribute('font-weight', '600');
      label.textContent = n.label;
      g.appendChild(label);

      const select = () => selectTreeNode(n.id);
      g.addEventListener('click', select);
      g.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select();
        }
      });

      svg.appendChild(g);
    });

    selectTreeNode('r2r');
  }

  function selectTreeNode(id) {
    const paper = PAPERS.find(p => p.id === id);
    const node = TREE_NODES.find(n => n.id === id);
    if (!paper || !node) return;

    document.querySelectorAll('.tree-node').forEach(el => {
      el.classList.toggle('selected', el.getAttribute('data-id') === id);
    });

    document.getElementById('insp-venue').textContent = `${paper.venue} · ${IS_EN ? (PART_LABELS_EN[paper.part] || paper.partLabel) : paper.partLabel}`;
    document.getElementById('insp-title').textContent = `${paper.short} — ${paper.title}`;
    document.getElementById('insp-desc').textContent = IS_EN
      ? `${paper.authors} (${paper.year})`
      : `${paper.why} (${paper.authors})`;
    document.getElementById('insp-section').setAttribute('href', node.section);
    const linkEl = document.getElementById('insp-link');
    linkEl.style.display = 'inline-flex';
    linkEl.setAttribute('href', paper.url);
  }

  /* ------------------------------------------------------------------------
     3. Interactive Model 1: Slow-Fast VLN Latency & Motion Simulator
     ------------------------------------------------------------------------ */
  let simMode = 'sync';

  function updateSimulator() {
    const latency = parseFloat(document.getElementById('sl-latency').value);
    const speed = parseFloat(document.getElementById('sl-speed').value);
    const chunk = parseFloat(document.getElementById('sl-chunk').value);

    document.getElementById('val-latency').textContent = `${latency.toFixed(1)} s`;
    document.getElementById('val-speed').textContent = `${speed.toFixed(1)} m/s`;
    document.getElementById('val-chunk').textContent = `${chunk.toFixed(1)} s`;

    const kpiSpeed = document.getElementById('kpi-eff-speed');
    const kpiIdle = document.getElementById('kpi-idle');
    const kpiDrift = document.getElementById('kpi-drift');
    const trackVlm = document.getElementById('track-vlm');
    const trackBase = document.getElementById('track-base');
    const diag = document.getElementById('sim-diagnosis');

    if (simMode === 'sync') {
      const cycle = latency + chunk;
      const idleRatio = (latency / cycle) * 100;
      const effSpeed = speed * (chunk / cycle);
      const drift = 0.0;

      kpiSpeed.textContent = `${effSpeed.toFixed(2)} m/s`;
      kpiSpeed.className = effSpeed < 0.35 ? 'kpi-value warn' : 'kpi-value';
      kpiIdle.textContent = `${Math.round(idleRatio)}%`;
      kpiIdle.className = idleRatio > 35 ? 'kpi-value warn' : 'kpi-value';
      kpiDrift.textContent = `${drift.toFixed(2)} m`;
      kpiDrift.className = 'kpi-value good';

      const latPct = (latency / cycle) * 50;
      const movPct = (chunk / cycle) * 50;
      trackVlm.innerHTML = `
        <div class="seg seg-vlm" style="width:${latPct}%">VLM ${latency.toFixed(1)}s</div>
        <div class="seg" style="width:${movPct}%;background:transparent;color:var(--ink-subtle)">대기</div>
        <div class="seg seg-vlm" style="width:${latPct}%">VLM ${latency.toFixed(1)}s</div>
        <div class="seg" style="width:${movPct}%;background:transparent;color:var(--ink-subtle)">대기</div>
      `;
      trackBase.innerHTML = `
        <div class="seg seg-stop" style="width:${latPct}%">STOP</div>
        <div class="seg seg-move" style="width:${movPct}%">MOVE ${chunk.toFixed(1)}s</div>
        <div class="seg seg-stop" style="width:${latPct}%">STOP</div>
        <div class="seg seg-move" style="width:${movPct}%">MOVE ${chunk.toFixed(1)}s</div>
      `;

      diag.innerHTML = IS_EN
        ? (idleRatio > 45
            ? `<strong>Stop-and-Go Bottleneck:</strong> The robot spends <strong>${Math.round(idleRatio)}%</strong> of total travel time frozen mid-corridor waiting on VLM inference—blocking pedestrians and accumulating start-stop jitter (<code>LiveVLN</code>).`
            : `<strong>Synchronous Stable Regime:</strong> Zero overshoot, but each cycle pauses for ${latency.toFixed(1)}s of inference latency, dropping effective speed to ${effSpeed.toFixed(2)} m/s.`)
        : (idleRatio > 45
            ? `<strong>Stop-and-Go 병목:</strong> 전체 주행 시간의 <strong>${Math.round(idleRatio)}%</strong>를 복도 한가운데 멈춰 서서 VLM 응답을 기다린다. 실제 건물에서는 보행자 흐름을 막고 정지·출발 진동이 누적된다(<code>LiveVLN</code>이 정면으로 다루는 문제).`
            : `<strong>동기식 안정 구간:</strong> 오버슈트는 없지만, 추론 지연(${latency.toFixed(1)}s)만큼 매 주기마다 강제 정지가 발생해 유효 속도가 ${effSpeed.toFixed(2)} m/s로 떨어진다.`);
    } else {
      const stall = Math.max(0, latency - chunk);
      const cycle = Math.max(latency, chunk);
      const idleRatio = (stall / cycle) * 100;
      const effSpeed = speed * (1 - stall / cycle);
      const drift = speed * latency;

      kpiSpeed.textContent = `${effSpeed.toFixed(2)} m/s`;
      kpiSpeed.className = 'kpi-value good';
      kpiIdle.textContent = `${Math.round(idleRatio)}%`;
      kpiIdle.className = idleRatio > 10 ? 'kpi-value warn' : 'kpi-value good';
      kpiDrift.textContent = `${drift.toFixed(2)} m`;
      kpiDrift.className = drift > 1.2 ? 'kpi-value warn' : 'kpi-value';

      const latPct = Math.min(50, (latency / cycle) * 50);
      const movPct = Math.min(50, (chunk / cycle) * 50);
      const stallPct = Math.max(0, 50 - movPct);

      trackVlm.innerHTML = `
        <div class="seg seg-vlm" style="width:${latPct}%">S2 추론 ${latency.toFixed(1)}s</div>
        <div class="seg" style="width:${50 - latPct}%;background:transparent"></div>
        <div class="seg seg-vlm" style="width:${latPct}%">S2 추론 ${latency.toFixed(1)}s</div>
        <div class="seg" style="width:${50 - latPct}%;background:transparent"></div>
      `;
      trackBase.innerHTML = `
        <div class="seg seg-move" style="width:${movPct}%">S1 연속 주행</div>
        ${stallPct > 1 ? `<div class="seg seg-stop" style="width:${stallPct}%">고갈</div>` : ''}
        <div class="seg seg-drift" style="width:${movPct}%">S1 주행 (오버랩)</div>
        ${stallPct > 1 ? `<div class="seg seg-stop" style="width:${stallPct}%">고갈</div>` : ''}
      `;

      if (stall > 0.05) {
        diag.innerHTML = IS_EN
          ? `<strong>Chunk Queue Starvation:</strong> VLM latency (${latency.toFixed(1)}s) exceeds chunk duration (${chunk.toFixed(1)}s), forcing System 1 to stall anyway. Extend the chunk or speed up VLM inference.`
          : `<strong>청크 고갈 발생:</strong> VLM 지연(${latency.toFixed(1)}s)이 액션 청크(${chunk.toFixed(1)}s)보다 길어 System 1이 결국 멈춘다. 청크를 늘리거나 VLM 추론을 경량화해야 한다.`;
      } else if (drift > 1.2) {
        diag.innerHTML = IS_EN
          ? `<strong>Overshoot Risk (NavBind · PACE Regime):</strong> Zero stalls, but the robot advances <strong>${drift.toFixed(2)}m</strong> while the VLM thinks. Phase-aware chunk execution (<code>PACE</code>) and fast local avoidance (<code>DualVLN</code>) are essential near forks.`
          : `<strong>오버슈트 주의 (NavBind · PACE 영역):</strong> 정지 없이 빠르지만, VLM이 생각하는 동안 로봇이 이미 <strong>${drift.toFixed(2)}m</strong> 전진해 버린다. 좁은 갈림길이나 문 앞에서는 <em>위상 보정(PACE)</em>과 빠른 로컬 회피(<code>DualVLN</code>)가 필수다.`;
      } else {
        diag.innerHTML = IS_EN
          ? `<strong>Ideal Slow-Fast Balance:</strong> 0% idle stalls while keeping stale-observation drift within <strong>${drift.toFixed(2)}m</strong>—the target operating envelope of <code>DualVLN</code> and <code>StreamVLN</code>.`
          : `<strong>이상적 Slow-Fast 균형:</strong> 정지 비율 0%로 자연스럽게 주행하면서도 지연 중 이동 거리가 <strong>${drift.toFixed(2)}m</strong> 이내로 제어된다. <code>DualVLN</code>과 <code>StreamVLN</code>이 지향하는 동작 영역이다.`;
      }
    }
  }

  /* ------------------------------------------------------------------------
     4. Interactive Model 2: Real-World Failure Triage Matrix
     ------------------------------------------------------------------------ */
  const TRIAGE_DATA = {
    fork: {
      title: '① 복도 갈림길 오판 (Route Fork Misbinding)',
      symptom: '"엘리베이터 지나서 두 번째 왼쪽 복도로 들어가"라는 지시에서 첫 번째 문으로 들어가거나 직진해 버린다.',
      simVsReal: '시뮬레이터에서는 시야가 깨끗하고 그래프 노드가 갈림길에 딱 맞춰져 있지만, 실세계에서는 비스듬한 각도·유리 반사·지연된 프레임 때문에 지시 구절과 분기점의 바인딩이 어긋난다.',
      capability: 'Instruction-Action Binding & Spatial Grounding (의미와 기하의 정렬)',
      papers: 'NavBind (2026) · JanusVLN (ICLR 2026) · Progress-Think (CVPR 2026)'
    },
    embodied: {
      title: '② 물리·시각 신체화 격차 (Physical & Visual Embodied Gap)',
      symptom: '시뮬레이터에서 높은 성공률을 보이던 모델이 휴머노이드·사족·바퀴 로봇의 실제 물리 역학과 제한된 시야각(FOV) 앞에서 급격히 무너진다.',
      simVsReal: '이상적 시뮬레이터는 고정 카메라 높이와 매끄러운 이동을 가정하지만, 실제 로봇은 보행에 따른 카메라 흔들림·높이 변화, 조명 차이, 좁은 공간에서의 미끄러짐·충돌 제약을 동시에 겪는다.',
      capability: 'Cross-Embodiment Robustness & Physical Feasibility (물리적 실행 가능성)',
      papers: 'VLN-PE (ICCV 2025) · Where Did It Go Wrong? (ACL 2026) · X-Fly (arXiv 2026)'
    },
    change: {
      title: '③ 닫힌 문·바뀐 가구 (Dynamic 4D World Shift)',
      symptom: '어제 기억해 둔 지름길 문이 오늘 닫혀 있거나, 복도에 택배 상자가 쌓여 있을 때 같은 자리에서 무한 반복한다.',
      simVsReal: 'Matterport3D 기반 정적 환경에서는 맵이 절대 변하지 않지만, 실제 건물은 시간대마다 문·사람·가구가 바뀐다.',
      capability: 'Selective Forgetting & 4D Belief Updating (기억 갱신과 능동 우회)',
      papers: 'MOON (2026) · EvoNav-Bench (2026) · Predictive 4D Belief (2026) · ActiveVLN (ICRA 2026)'
    },
    stutter: {
      title: '④ 복도 정체·충돌 (Stop-and-Go & Chunk Phase Lag)',
      symptom: '1초 움직이고 2초 멈추기를 반복하다가, 다음 액션 청크로 넘어가는 순간 문틀에 부딪힌다.',
      simVsReal: '시뮬레이터는 추론 중 시간이 멈추지만(step-locked), 실제 물리 세계에서는 관성과 보행자, 네트워크 지연이 실시간으로 흐른다.',
      capability: 'Asynchronous Dual-System Control & Phase-Aware Chunk Execution',
      papers: 'LiveVLN (RA-L 2026) · DualVLN (ICLR 2026) · PACE (NeurIPS 2026) · SidewalkBench (CoRL 2026)'
    },
    waiting: {
      title: '⑤ 임시 대기 vs 목표 종료 혼동 (Non-Terminal WAIT ≠ Goal STOP)',
      symptom: '횡단보도·닫힌 엘리베이터·지나가는 보행자 앞에서 멈추려다 STOP으로 에피소드가 조기 종료되거나, 반대로 기다리지 않고 그대로 돌진한다.',
      simVsReal: '정적 실내 벤치마크(R2R/VLN-CE)에는 양보·대기 상황이 없어 이산 액션 공간에 WAIT 토큰이 없고, 완료 플래그가 분리된 모델조차 동적 대기 문맥을 학습하지 못한다.',
      capability: 'Decoupled Waiting Action Space & Context-Aware Yielding',
      papers: 'OmniNav (ICLR 2026) · VLM-Social-Nav (RA-L 2025) · HA-VLN 2.0 (IROS 2026) · SidewalkBench (CoRL 2026)'
    }
  };

  const TRIAGE_DATA_EN = {
    fork: {
      title: '① Route Fork Misbinding',
      symptom: 'Given "pass the elevator and take the second hallway on the left", the agent enters the first door or walks straight past.',
      simVsReal: 'Simulators provide clean viewpoints aligned with graph forks, whereas oblique real-world angles, glass reflections, and delayed frames break clause-to-branch binding.',
      capability: 'Instruction-Action Binding & Spatial Grounding',
      papers: 'NavBind (2026) · JanusVLN (ICLR 2026) · Progress-Think (CVPR 2026)'
    },
    embodied: {
      title: '② Physical & Visual Embodied Gap',
      symptom: 'Policies with high simulator SR degrade sharply under real humanoid, quadruped, or wheeled kinematics and narrow camera FOV.',
      simVsReal: 'Idealized simulators assume fixed camera height and smooth slides, while physical robots face gait shake, lighting shifts, slips, and tight collision margins.',
      capability: 'Cross-Embodiment Robustness & Physical Feasibility',
      papers: 'VLN-PE (ICCV 2025) · Where Did It Go Wrong? (ACL 2026) · X-Fly (arXiv 2026)'
    },
    change: {
      title: '③ Closed Doors & Moved Furniture (4D World Shift)',
      symptom: 'When yesterday’s shortcut door is closed or boxes block a corridor, static-memory agents loop indefinitely.',
      simVsReal: 'Matterport3D scans are frozen in time, whereas real buildings evolve hourly as doors, people, and furniture move.',
      capability: 'Selective Forgetting & 4D Belief Updating',
      papers: 'MOON (2026) · EvoNav-Bench (2026) · Predictive 4D Belief (2026) · ActiveVLN (ICRA 2026)'
    },
    stutter: {
      title: '④ Corridor Stalling & Collisions (Stop-and-Go)',
      symptom: 'The robot moves 1s, freezes 2s to query the VLM, and clips a doorframe right at an action-chunk boundary.',
      simVsReal: 'Step-locked simulators pause physics during inference, whereas real inertia, pedestrians, and network latency never stop.',
      capability: 'Asynchronous Dual-System Control & Phase-Aware Chunk Execution',
      papers: 'LiveVLN (RA-L 2026) · DualVLN (ICLR 2026) · PACE (NeurIPS 2026) · SidewalkBench (CoRL 2026)'
    },
    waiting: {
      title: '⑤ Temporary Waiting vs. Goal Termination (WAIT ≠ STOP)',
      symptom: 'At crosswalks, closed elevator doors, or crossing pedestrians, policies either prematurely terminate via STOP or drive straight into moving hazards.',
      simVsReal: 'Static indoor benchmarks omit dynamic yielding, leaving discrete VLN action spaces without a WAIT token and continuous policies untrained for context-aware pauses.',
      capability: 'Decoupled Waiting Action Space & Context-Aware Yielding',
      papers: 'OmniNav (ICLR 2026) · VLM-Social-Nav (RA-L 2025) · HA-VLN 2.0 (IROS 2026) · SidewalkBench (CoRL 2026)'
    }
  };

  function renderTriage(key) {
    const d = (IS_EN ? TRIAGE_DATA_EN : TRIAGE_DATA)[key];
    const panel = document.getElementById('triage-panel');
    if (!d || !panel) return;
    panel.innerHTML = `
      <h4 style="margin:0 0 6px;font-size:16px;">${d.title}</h4>
      <p style="margin:0;font-size:14px;color:var(--ink-muted);"><strong>${IS_EN ? 'Symptom:' : '현장 증상:'}</strong> ${d.symptom}</p>
      <div class="triage-grid">
        <div class="triage-col">
          <h5>Why Sim ≠ Real</h5>
          <p>${d.simVsReal}</p>
        </div>
        <div class="triage-col">
          <h5>${IS_EN ? 'Failing Capability' : '실패한 핵심 능력'}</h5>
          <p>${d.capability}</p>
        </div>
        <div class="triage-col">
          <h5>${IS_EN ? 'Key Papers' : '관련 연구'}</h5>
          <p><strong>${d.papers}</strong></p>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     5. Filterable Paper Archive
     ------------------------------------------------------------------------ */
  let archiveFilter = 'all';
  let archiveQuery = '';

  function renderArchive() {
    const grid = document.getElementById('archive-grid');
    if (!grid) return;
    const q = archiveQuery.trim().toLowerCase();
    const list = PAPERS.filter(p => {
      if (archiveFilter !== 'all' && p.part !== archiveFilter) return false;
      if (!q) return true;
      return `${p.short} ${p.title} ${p.authors} ${p.venue} ${p.why}`.toLowerCase().includes(q);
    });

    if (list.length === 0) {
      grid.innerHTML = `<p style="grid-column:1/-1;color:var(--ink-subtle);padding:20px 0;">${IS_EN ? 'No matching papers found.' : '검색 조건에 맞는 논문이 없다.'}</p>`;
      return;
    }

    grid.innerHTML = list.map(p => `
      <article class="archive-item">
        <div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <span class="venue-tag">${p.venue}</span>
            <span class="venue-tag accent">${IS_EN ? (PART_LABELS_EN[p.part] || p.partLabel) : p.partLabel}</span>
          </div>
          <div class="archive-item-title">
            <a href="${p.url}" target="_blank" rel="noopener">${p.short} · ${p.title} ↗</a>
          </div>
          ${IS_EN ? '' : `<p class="archive-item-why" style="margin-top:6px;">${p.why}</p>`}
        </div>
        <div class="archive-item-foot">
          <span>${IS_EN ? p.authors.replace(/ 외$/, ' et al.') : p.authors}</span>
          <span>${p.year}</span>
        </div>
      </article>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     6. Floating Glossary Popover
     ------------------------------------------------------------------------ */
  const GLOSSARY = {
    'occupancy-grid': {
      title: 'Occupancy Grid Map (점유 격자 지도)',
      body: '공간을 일정 크기의 2D/3D 셀로 나누고, 각 셀이 장애물로 점유되어 있을 확률을 센서 관측으로 누적 갱신하는 고전 지도 표상이다.'
    },
    'slam': {
      title: 'SLAM (Simultaneous Localization and Mapping)',
      body: '미지의 환경에서 로봇이 스스로 지도를 그리면서(Mapping) 동시에 그 지도 위에서 자기 위치(Localization)를 추정하는 문제이자 핵심 기술 스택이다.'
    },
    'pure-pursuit': {
      title: 'Pure Pursuit (경로 추종 제어)',
      body: '전방 일정 거리(lookahead distance)의 경로 위 목표점을 향해 일정한 곡률의 원호를 그리며 조향하는 대표적 기하학적 경로 추종 알고리즘이다.'
    },
    'r2r': {
      title: 'R2R (Room-to-Room, CVPR 2018)',
      body: 'Matterport3D 실내 스캔의 파노라마 노드 그래프 위에서 영어 자연어 지시를 따라 목표 지점까지 이동하는 최초의 VLN 벤치마크다.'
    },
    'nav-graph': {
      title: 'Navigation Graph (이산 내비게이션 그래프)',
      body: '실내 공간을 미리 연결된 파노라마 노드의 그래프로 추상화한 구조. 에이전트가 인접 노드를 고르면 충돌 없이 즉시 이동(순간이동)하므로 저수준 제어 문제가 가려진다.'
    },
    'spl': {
      title: 'SPL (Success weighted by Path Length)',
      body: '단순 성공 여부(0 또는 1)에 "최단 경로 길이 / 실제 이동 경로 길이"를 곱한 지표. 우연히 오래 헤매다 도착한 에이전트에게 높은 점수를 주지 않기 위해 표준으로 쓰인다.'
    },
    'vla': {
      title: 'Navigation VLA (Vision-Language-Action)',
      body: '대규모 시각-언어 모델(VLM)을 백본으로 삼아 카메라 영상과 언어·지도 지시를 입력받고, 로봇의 이동 명령이나 연속 궤적(Action)을 직접 생성하는 모델 계열이다.'
    },
    'dual-system': {
      title: 'System 2 / System 1 (Slow-Fast Dual System)',
      body: '인지과학의 이중 처리 이론을 로봇에 옮긴 구조. 느리지만 똑똑한 VLM(System 2)이 목표와 의미를 추론하고, 빠른 저수준 정책(System 1)이 10~30Hz로 안전하게 주행한다.'
    },
    'action-chunk': {
      title: 'Action Chunk (액션 청크)',
      body: '모델이 한 번의 추론으로 단일 스텝이 아니라 향후 H초(또는 K스텝) 분량의 연속 행동 시퀀스를 한꺼번에 예측하는 기법. 추론 지연의 영향을 줄이지만 청크 경계에서 위상 오차가 생길 수 있다.'
    },
    'topological-memory': {
      title: 'Persistent / Topological Memory (지속 위상 메모리)',
      body: '에피소드가 끝나도 지우지 않고 장소 노드와 연결 관계, 관측 시각 특징을 누적해 두는 장기 기억 구조. 같은 건물을 반복 주행할 때 탐색 비용을 크게 줄인다.'
    },
    '4d-belief': {
      title: '4D Belief (시공간 믿음 상태)',
      body: '3D 공간 구조에 시간(t) 축을 더해, "문이나 물체가 지금도 그 자리에 있을 확률"을 확률적·동적으로 갱신하는 공간 표상이다.'
    },
    'embodied-gap': {
      title: 'Embodied Gap (신체화 격차)',
      body: '시뮬레이터 속 이상적인 에이전트와 실제 물리 로봇(카메라 높이, 시야각, 바퀴 미끄러짐, 조명 변화, 센서 지연) 사이의 간극으로 인해 발생하는 성능 저하를 뜻한다.'
    },
    'stop-and-go': {
      title: 'Stop-and-Go Loop (정지-출발 정체 루프)',
      body: 'VLM 추론 지연이 길어 로봇이 조금 움직였다가 멈춰 생각하고 다시 움직이기를 반복하는 현상. 실제 복도에서는 주행 효율과 안전성을 크게 해친다.'
    },
    'route-fork': {
      title: 'Route Fork Binding (갈림길 지시-행동 바인딩)',
      body: '복도 교차로나 여러 문이 동시에 보이는 분기점에서 언어 지시의 방향·순서 표현("두 번째 왼쪽")을 정확한 시각적 경로에 연결하는 능력이다.'
    },
    'action-tokenization': {
      title: 'Action Tokenization (이산 액션 토큰화)',
      body: 'RT-1·RT-2·OpenVLA에서 정립된 기법으로, 연속 로봇 행동을 256개 균일 구간(bin)이나 이산 기호로 양자화해 VLM이 다음 단어를 예측하듯 자기회귀로 행동을 생성하게 만든다.'
    },
    'waypoint-chunk': {
      title: 'Continuous Waypoint Chunk (연속 웨이포인트 청크)',
      body: '로봇 로컬 좌표계에서 미래 H개의 상대 위치·헤딩 시퀀스 {(x, y, θ)}를 한 번에 예측하는 내비게이션 액션 표현. Pure Pursuit 같은 연속 추종기와 결합해 부드러운 곡선 주행을 만든다.'
    },
    'receding-horizon': {
      title: 'Receding Horizon Control (RHC · 실행 지평선)',
      body: '미래 행동을 여러 단계 예측하고 그중 앞부분을 실행한 뒤 새 관측을 바탕으로 다시 계획하는 제어 방식이다.'
    },
    'non-terminal-wait': {
      title: 'Non-Terminal Waiting (비종료 대기 · WAIT ≠ STOP)',
      body: '목적지 도착으로 에피소드를 끝내는 STOP과 달리, 보행자·차량·엘리베이터 문 앞에서 잠시 정지했다가 상황이 풀리면 주행을 재개하는 문맥적 대기 능력이다.'
    }
  };

  function setupGlossary() {
    const pop = document.getElementById('glossary-popover');
    const popTerm = document.getElementById('glossary-pop-term');
    const popBody = document.getElementById('glossary-pop-body');
    const popClose = document.getElementById('glossary-pop-close');

    document.querySelectorAll('.term').forEach(el => {
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      const open = () => {
        const key = el.getAttribute('data-term');
        const entry = GLOSSARY[key];
        if (!entry) return;
        popTerm.textContent = entry.title;
        popBody.textContent = entry.body;
        pop.classList.add('open');
      };
      el.addEventListener('click', open);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    popClose.addEventListener('click', () => pop.classList.remove('open'));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') pop.classList.remove('open');
    });
  }

  /* ------------------------------------------------------------------------
     7. Theme, Progress Bar, Scroll-Spy, Expandable Notes & Utilities
     ------------------------------------------------------------------------ */
  function setupChrome() {
    const themeBtn = document.getElementById('theme-toggle');
    const saved = localStorage.getItem('vln-atlas-theme');
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      themeBtn.textContent = 'LIGHT';
    }
    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('vln-atlas-theme', 'light');
        themeBtn.textContent = 'DARK';
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('vln-atlas-theme', 'dark');
        themeBtn.textContent = 'LIGHT';
      }
    });

    document.getElementById('print-btn').addEventListener('click', () => window.print());

    const mobBtn = document.getElementById('toc-mobile-btn');
    const sidebar = document.getElementById('sidebar');
    mobBtn.addEventListener('click', () => {
      const open = sidebar.classList.toggle('mobile-open');
      mobBtn.setAttribute('aria-expanded', String(open));
    });
    sidebar.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        sidebar.classList.remove('mobile-open');
        mobBtn.setAttribute('aria-expanded', 'false');
      });
    });

    const progressEl = document.getElementById('reading-progress');
    const topBtn = document.getElementById('top-btn');
    const tocLinks = Array.from(document.querySelectorAll('.toc-link'));
    const sections = tocLinks
      .map(a => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, (scrollTop / docH) * 100) : 0;
      progressEl.style.width = `${pct}%`;
      topBtn.classList.toggle('visible', scrollTop > 420);

      let currentId = sections[0]?.id;
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= 130) {
          currentId = sec.id;
        }
      }
      tocLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    document.querySelectorAll('[data-quiz-btn]').forEach(btn => {
      const defaultLabel = btn.textContent;
      btn.addEventListener('click', () => {
        const ans = btn.nextElementSibling;
        const open = ans.classList.toggle('open');
        btn.textContent = open ? (IS_EN ? 'Hide' : '접기') : defaultLabel;
      });
    });

    // Preserve #hash when switching KO <-> EN
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', e => {
        if (window.location.hash) {
          e.preventDefault();
          window.location.href = `${langBtn.getAttribute('href')}${window.location.hash}`;
        }
      });
    }

    // Click-to-Zoom Paper Figures
    const lb = document.getElementById('fig-lightbox');
    const lbImg = document.getElementById('fig-lightbox-img');
    const lbCap = document.getElementById('fig-lightbox-cap');
    if (lb && lbImg && lbCap) {
      document.querySelectorAll('.paper-fig-plate').forEach(plate => {
        plate.addEventListener('click', () => {
          const img = plate.querySelector('img');
          const cap = plate.parentElement.querySelector('figcaption span');
          if (!img) return;
          lbImg.src = img.src;
          lbImg.alt = img.alt || '';
          lbCap.textContent = cap ? cap.textContent : '';
          lb.classList.add('open');
        });
      });
      lb.addEventListener('click', e => {
        if (e.target === lb) lb.classList.remove('open');
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') lb.classList.remove('open');
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Init
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    renderEvolutionTree();
    setupGlossary();
    setupChrome();

    ['sl-latency', 'sl-speed', 'sl-chunk'].forEach(id => {
      document.getElementById(id).addEventListener('input', updateSimulator);
    });
    document.querySelectorAll('[data-sim-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        simMode = btn.getAttribute('data-sim-mode');
        document.querySelectorAll('[data-sim-mode]').forEach(b => b.classList.toggle('active', b === btn));
        updateSimulator();
      });
    });
    updateSimulator();

    document.querySelectorAll('[data-triage]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-triage]').forEach(b => b.classList.toggle('active', b === btn));
        renderTriage(btn.getAttribute('data-triage'));
      });
    });
    renderTriage('fork');

    document.querySelectorAll('#archive-filters .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        archiveFilter = btn.getAttribute('data-filter');
        document.querySelectorAll('#archive-filters .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
        renderArchive();
      });
    });
    document.getElementById('archive-search').addEventListener('input', e => {
      archiveQuery = e.target.value;
      renderArchive();
    });
    renderArchive();
  });
})();
