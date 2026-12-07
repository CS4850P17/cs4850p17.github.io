/* Approved local copy from CONTENT.md, with updated project and team information. */
window.ASPEC_CONTENT = {
  "en": {
    "ui": {
      "home": "Home",
      "language": "Language",
      "eyebrow": "P17 · TEAM 3 · CS 4850 · FALL 2026",
      "slogan": "Better Data. Smarter Decisions.",
      "intro": "A centralized KPI dashboard designed to bring scattered data together, simplify performance analysis, and support informed decisions.",
      "scroll": "Scroll to explore",
      "explore": "Explore the project",
      "navigation": "Project sections",
      "journey": "Explore the journey",
      "choose": "Select a node to explore the project",
      "cycle": "A continuous cycle of learning, building, and improving.",
      "description": "A centralized KPI dashboard designed to bring scattered data together, simplify performance analysis, and support informed decisions.",
      "english": "English",
      "korean": "Korean",
      "projectTitle": "Integrated Production KPI Dashboard for Module Manufacturing",
      "university": "Kennesaw State University",
      "sourceCode": "Source Code",
      "finalReport": "Final Report",
      "watchDemo": "Watch Demo",
      "demoTitle": "A-Spec Project Demo",
      "closeDemo": "Close",
      "watchYoutube": "Watch on YouTube"
    },
    "sections": {
      "overview": {
        "label": "A-Spec",
        "title": "Why A-Spec?",
        "number": "A-SPEC",
        "layout": "overview",
        "blocks": [
          {
            "type": "paragraph",
            "text": "In today's world, data is one of the most valuable resources an organization has. It is continuously collected to measure performance, compare results, and support decision-making. As organizations grow, so do the volume and complexity of their data."
          },
          {
            "type": "paragraph",
            "text": "Imagine having to navigate multiple files, compare different records, and manually calculate results just to determine whether a single performance target has been met. This process can be time-consuming, inefficient, and prone to human error."
          },
          {
            "type": "paragraph",
            "text": "A-Spec was created to address this challenge by bringing scattered data together, simplifying performance analysis, and helping users make more informed decisions."
          },
          {
            "type": "closing",
            "text": "Better Data. Smarter Decisions."
          }
        ]
      },
      "planning": {
        "label": "Planning",
        "title": "From Challenges to Objectives",
        "number": "01 · Planning",
        "layout": "planning",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Our goal was to develop a centralized KPI dashboard that simplifies the process of collecting, processing, and analyzing data from multiple sources."
          },
          {
            "type": "paragraph",
            "text": "Rather than requiring users to manually navigate different files and calculate performance metrics, we envisioned a unified system that brings information together and presents meaningful insights through an interactive dashboard."
          },
          {
            "type": "heading",
            "text": "Project Objectives"
          },
          {
            "type": "cards",
            "variant": "objectives",
            "items": [
              {
                "title": "Data Integration:",
                "text": "Bring data from multiple sources into a unified environment.",
                "icon": 0
              },
              {
                "title": "Data Validation:",
                "text": "Identify inconsistent, incomplete, or invalid data before analysis.",
                "icon": 1
              },
              {
                "title": "KPI Standardization:",
                "text": "Apply consistent calculation methods across different datasets.",
                "icon": 2
              },
              {
                "title": "Performance Monitoring:",
                "text": "Enable users to compare actual performance against established targets.",
                "icon": 3
              },
              {
                "title": "Interactive Visualization:",
                "text": "Present complex information through clear, accessible, and interactive visuals.",
                "icon": 4
              },
              {
                "title": "Decision Support:",
                "text": "Reduce manual effort and help users make more informed decisions.",
                "icon": 5
              }
            ]
          }
        ]
      },
      "analysis": {
        "label": "Analysis",
        "title": "Understanding Before Building",
        "number": "02 · Analysis",
        "layout": "analysis",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Before designing A-Spec, our team needed to understand the available data, its structure, and the requirements of the company. Bringing information together requires more than simply combining files. It requires understanding what the data represents and how it can be used meaningfully."
          },
          {
            "type": "heading",
            "text": "Understanding the Data"
          },
          {
            "type": "paragraph",
            "text": "Our team examined data from multiple enterprise data sources and Excel files to understand their structures, formats, and relationships."
          },
          {
            "type": "flow",
            "label": "Understanding the Data",
            "steps": [
              {
                "sources": [
                  "Data Source A",
                  "Data Source B",
                  "Data Source C"
                ]
              },
              {
                "label": "Data & Requirements Analysis"
              },
              {
                "label": "Defined System Requirements"
              }
            ]
          },
          {
            "type": "heading",
            "text": "Identifying Challenges"
          },
          {
            "type": "list",
            "items": [
              "Differences in data structures and formats.",
              "Missing, inconsistent, or invalid records.",
              "Relationships between different datasets.",
              "The need for consistent KPI calculation methods."
            ]
          },
          {
            "type": "heading",
            "text": "Defining Requirements"
          },
          {
            "type": "paragraph",
            "text": "Based on our analysis and discussions with the company, we identified the essential requirements for data ingestion, validation, transformation, KPI calculation, and interactive visualization."
          },
          {
            "type": "paragraph",
            "text": "These findings established the foundation for the system design and guided our development decisions."
          }
        ]
      },
      "design": {
        "label": "Design",
        "title": "Designing the Connection",
        "number": "03 · Design",
        "layout": "design",
        "blocks": [
          {
            "type": "paragraph",
            "text": "With the requirements established, our team focused on designing a system that could transform disconnected data into meaningful and accessible information."
          },
          {
            "type": "paragraph",
            "text": "A-Spec was designed around a structured data pipeline, where each component has a specific responsibility, from receiving raw data to presenting actionable insights."
          },
          {
            "type": "heading",
            "text": "System Architecture"
          },
          {
            "type": "flow",
            "label": "System Architecture",
            "steps": [
              {
                "label": "Generic sources"
              },
              {
                "label": "Excel",
                "annotation": {
                  "title": "Data Input:",
                  "text": "Collect data from multiple sources through Excel files."
                }
              },
              {
                "label": "Python",
                "annotation": {
                  "title": "Data Processing:",
                  "text": "Use Python to ingest, validate, clean, and transform incoming data."
                }
              },
              {
                "label": "SQL database",
                "annotation": {
                  "title": "Data Storage:",
                  "text": "Organize processed data within a unified SQL database."
                }
              },
              {
                "label": "Power BI",
                "annotation": {
                  "title": "Data Visualization:",
                  "text": "Use Power BI to calculate, analyze, and present KPIs through interactive dashboards."
                }
              },
              {
                "label": "Meaningful Insights"
              }
            ],
            "variant": "architecture"
          },
          {
            "type": "heading",
            "text": "User-Centered Design"
          },
          {
            "type": "paragraph",
            "text": "Beyond data processing, our team focused on creating an interface that makes complex information easier to understand."
          },
          {
            "type": "paragraph",
            "text": "Through initial mockups, feedback, and design revisions, we aimed to create a dashboard that balances functionality, clarity, and ease of use."
          },
          {
            "type": "flow",
            "label": "User-Centered Design",
            "steps": [
              {
                "label": "Mockup"
              },
              {
                "label": "Feedback"
              },
              {
                "label": "Refinement"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "The design connects technical processes with practical user needs, turning raw information into meaningful insights."
          }
        ]
      },
      "development": {
        "label": "Development",
        "title": "Bringing the Design to Life",
        "number": "04 · Development",
        "layout": "development",
        "blocks": [
          {
            "type": "paragraph",
            "text": "With a clear system design in place, our team began turning requirements and concepts into a working solution. Each component was developed with a specific responsibility while contributing to the overall functionality of A-Spec."
          },
          {
            "type": "cards",
            "variant": "technology",
            "items": [
              {
                "title": "Building the Data Pipeline",
                "text": "Using Python, our team developed a data pipeline to ingest, validate, and transform data from multiple sources into a consistent and structured format.",
                "kicker": "Python"
              },
              {
                "title": "Integrating the Database",
                "text": "A SQL database was used to organize processed data and provide a centralized foundation for analysis and visualization.",
                "kicker": "SQL"
              },
              {
                "title": "Developing the Dashboard",
                "text": "Using Power BI, our team developed KPI calculations, performance comparisons, and interactive visualizations to make information more accessible and meaningful.",
                "kicker": "Power BI"
              },
              {
                "title": "Collaborative Development",
                "text": "Throughout the development process, our team used Git and GitHub to manage source code, track changes, and collaborate on different system components.",
                "kicker": "Git & GitHub"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "By connecting these components, we brought A-Spec from an initial concept to a working proof of concept."
          }
        ]
      },
      "testing": {
        "label": "Testing",
        "title": "Building Confidence Through Testing",
        "number": "05 · Testing",
        "layout": "testing",
        "blocks": [
          {
            "type": "paragraph",
            "text": "A system is only as valuable as the information it provides. To build confidence in A-Spec, our team incorporated testing into the development process to evaluate system functionality, data quality, and reliability."
          },
          {
            "type": "flow",
            "label": "Building Confidence Through Testing",
            "steps": [
              {
                "label": "Test Input"
              },
              {
                "label": "Execute"
              },
              {
                "label": "Compare"
              },
              {
                "label": "Evaluate"
              }
            ]
          },
          {
            "type": "cards",
            "variant": "methods",
            "items": [
              {
                "title": "Automated Testing",
                "text": "Using pytest, our team developed automated test cases to verify the behavior of individual components and compare actual outputs against expected results."
              },
              {
                "title": "Data Validation Testing",
                "text": "Test datasets were used to evaluate how the system handles valid, incomplete, and inconsistent data throughout the data processing pipeline."
              },
              {
                "title": "Integration Testing",
                "text": "Our team performed integration checks to evaluate how different system components work together, including data processing, database connectivity, and dashboard integration."
              }
            ]
          },
          {
            "type": "heading",
            "text": "Testing Documentation"
          },
          {
            "type": "cards",
            "variant": "documents",
            "items": [
              {
                "title": "Software Test Plan (STP)"
              },
              {
                "title": "Software Test Report (STR)"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "The testing process was documented through a Software Test Plan (STP) and Software Test Report (STR), providing a structured record of testing objectives, procedures, and observed results."
          },
          {
            "type": "paragraph",
            "text": "Through testing, our team aimed to identify issues, improve system reliability, and establish a foundation for future improvements."
          }
        ]
      },
      "maintain": {
        "label": "Maintain & Improve",
        "title": "Beyond the First Version",
        "number": "06 · Maintain & Improve",
        "layout": "maintain",
        "blocks": [
          {
            "type": "paragraph",
            "text": "The completion of A-Spec marks the beginning of its potential for continuous improvement. As data, requirements, and user needs evolve, the system should evolve alongside them."
          },
          {
            "type": "heading",
            "text": "Continuous Improvement"
          },
          {
            "type": "paragraph",
            "text": "Future improvements can be guided by user feedback, system performance, and changing requirements. By identifying areas for improvement, refining existing features, and evaluating new changes, A-Spec can become more reliable, efficient, and adaptable over time."
          },
          {
            "type": "cycle",
            "label": "Continuous Improvement",
            "steps": [
              "Collect Feedback",
              "Identify Opportunities",
              "Implement Improvements",
              "Evaluate Results"
            ]
          },
          {
            "type": "heading",
            "text": "Future Opportunities"
          },
          {
            "type": "list",
            "items": [
              "Improve data validation and error handling.",
              "Expand support for additional data sources.",
              "Adapt KPI calculations to changing business requirements.",
              "Enhance dashboard usability based on user feedback.",
              "Improve system performance and maintainability."
            ]
          },
          {
            "type": "paragraph",
            "text": "A-Spec was developed as a proof of concept, providing a foundation upon which future improvements can be built."
          },
          {
            "type": "paragraph",
            "text": "We believe that building a meaningful solution is not simply about delivering a product, but creating something that has the potential to grow."
          }
        ]
      },
      "about": {
        "label": "About Us",
        "title": "Four Minds. One Shared Purpose.",
        "number": "About Us",
        "layout": "about",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We are four senior students from Kennesaw State University, brought together by a shared goal: to apply what we have learned to solve a real-world problem."
          },
          {
            "type": "paragraph",
            "text": "A-Spec represents more than a technical project. It represents our collaboration, curiosity, challenges, and growth throughout our journey as students."
          },
          {
            "type": "paragraph",
            "text": "Each team member brought different perspectives, skills, and ideas to the project. Together, we learned to navigate challenges, make decisions, adapt to feedback, and turn an idea into a meaningful solution."
          },
          {
            "type": "heading",
            "text": "Meet Our Team"
          },
          {
            "type": "cards",
            "variant": "team",
            "items": [
              {
                "title": "Saja Plath",
                "initial": "SP",
                "text": "Power BI Developer"
              },
              {
                "title": "Khoa Tran",
                "initial": "KT",
                "text": "Python Developer"
              },
              {
                "title": "Kaylie Le",
                "initial": "KL",
                "text": "Documentation & Software Testing"
              },
              {
                "title": "Leandro Cherulli",
                "initial": "LC",
                "text": "SQL Developer"
              }
            ]
          },
          {
            "type": "heading",
            "text": "Our Journey"
          },
          {
            "type": "paragraph",
            "text": "As we approach the end of our undergraduate journey, A-Spec stands as a reflection of what we have learned and what we can accomplish together."
          },
          {
            "type": "paragraph",
            "text": "We may be at the beginning of our professional careers, but we share a belief that meaningful technology begins with understanding people, identifying problems, and having the willingness to build something better."
          },
          {
            "type": "closing",
            "text": "Built together. Learned together. Ready for what comes next."
          }
        ]
      }
    }
  },
  "ko": {
    "ui": {
      "home": "홈",
      "language": "언어",
      "eyebrow": "P17 · 3팀 · CS 4850 · 2026년 가을",
      "slogan": "더 나은 데이터. 더 현명한 의사결정.",
      "intro": "분산된 데이터를 한곳에 모아 성과 분석을 간소화하고 합리적인 의사결정을 지원하도록 설계된 통합 KPI 대시보드입니다.",
      "scroll": "스크롤하여 자세히 보기",
      "explore": "프로젝트 둘러보기",
      "navigation": "프로젝트 섹션",
      "journey": "개발 여정 살펴보기",
      "choose": "노드를 선택하여 프로젝트를 살펴보세요",
      "cycle": "배우고, 만들고, 개선하는 지속적인 과정입니다.",
      "description": "분산된 데이터를 한곳에 모아 성과 분석을 간소화하고 합리적인 의사결정을 지원하도록 설계된 통합 KPI 대시보드입니다.",
      "english": "영어",
      "korean": "한국어",
      "projectTitle": "모듈 제조를 위한 통합 생산 KPI 대시보드",
      "university": "Kennesaw State University",
      "sourceCode": "소스 코드",
      "finalReport": "최종 보고서",
      "watchDemo": "데모 보기",
      "demoTitle": "A-Spec 프로젝트 데모",
      "closeDemo": "닫기",
      "watchYoutube": "YouTube에서 보기"
    },
    "sections": {
      "overview": {
        "label": "A-Spec",
        "title": "왜 A-Spec인가요?",
        "number": "A-SPEC",
        "layout": "overview",
        "blocks": [
          {
            "type": "paragraph",
            "text": "오늘날 데이터는 조직이 보유한 가장 가치 있는 자원 중 하나입니다. 성과를 측정하고 결과를 비교하며 의사결정을 지원하기 위해 데이터는 지속적으로 수집됩니다. 조직이 성장할수록 데이터의 양과 복잡성도 증가합니다."
          },
          {
            "type": "paragraph",
            "text": "단 하나의 성과 목표가 달성되었는지 확인하기 위해 여러 파일을 열고, 서로 다른 기록을 비교하며, 결과를 수작업으로 계산해야 한다고 생각해 보세요. 이러한 과정은 시간이 많이 걸리고 비효율적이며 인적 오류가 발생하기 쉽습니다."
          },
          {
            "type": "paragraph",
            "text": "A-Spec은 분산된 데이터를 통합하고 성과 분석을 간소화하여 사용자가 더 합리적인 의사결정을 내릴 수 있도록 이러한 문제를 해결하기 위해 개발되었습니다."
          },
          {
            "type": "closing",
            "text": "더 나은 데이터. 더 현명한 의사결정."
          }
        ]
      },
      "planning": {
        "label": "기획",
        "title": "과제에서 목표로",
        "number": "01 · 기획",
        "layout": "planning",
        "blocks": [
          {
            "type": "paragraph",
            "text": "우리의 목표는 여러 출처의 데이터를 수집하고 처리하며 분석하는 과정을 간소화하는 통합 KPI 대시보드를 개발하는 것이었습니다."
          },
          {
            "type": "paragraph",
            "text": "사용자가 여러 파일을 직접 확인하고 성과 지표를 계산하는 대신, 정보를 한곳에 모아 대화형 대시보드를 통해 의미 있는 인사이트를 제공하는 통합 시스템을 구상했습니다."
          },
          {
            "type": "heading",
            "text": "프로젝트 목표"
          },
          {
            "type": "cards",
            "variant": "objectives",
            "items": [
              {
                "title": "데이터 통합:",
                "text": "여러 출처의 데이터를 하나의 통합 환경으로 모읍니다.",
                "icon": 0
              },
              {
                "title": "데이터 검증:",
                "text": "분석 전에 불일치하거나 불완전하거나 유효하지 않은 데이터를 식별합니다.",
                "icon": 1
              },
              {
                "title": "KPI 표준화:",
                "text": "서로 다른 데이터셋에 일관된 계산 방식을 적용합니다.",
                "icon": 2
              },
              {
                "title": "성과 모니터링:",
                "text": "실제 성과와 설정된 목표를 비교할 수 있도록 합니다.",
                "icon": 3
              },
              {
                "title": "대화형 시각화:",
                "text": "복잡한 정보를 명확하고 이해하기 쉬운 대화형 시각 자료로 제공합니다.",
                "icon": 4
              },
              {
                "title": "의사결정 지원:",
                "text": "수작업을 줄이고 더 합리적인 의사결정을 지원합니다.",
                "icon": 5
              }
            ]
          }
        ]
      },
      "analysis": {
        "label": "분석",
        "title": "개발에 앞서 이해하기",
        "number": "02 · 분석",
        "layout": "analysis",
        "blocks": [
          {
            "type": "paragraph",
            "text": "A-Spec을 설계하기 전에 우리 팀은 사용 가능한 데이터와 그 구조, 그리고 회사의 요구사항을 이해해야 했습니다. 정보를 통합하는 일은 단순히 파일을 합치는 것 이상입니다. 데이터가 무엇을 의미하고 어떻게 활용될 수 있는지 이해해야 합니다."
          },
          {
            "type": "heading",
            "text": "데이터 이해"
          },
          {
            "type": "paragraph",
            "text": "우리 팀은 여러 기업 데이터 출처와 Excel 파일을 검토하여 데이터의 구조, 형식 및 상호 관계를 파악했습니다."
          },
          {
            "type": "flow",
            "label": "데이터 이해",
            "steps": [
              {
                "sources": [
                  "데이터 출처 A",
                  "데이터 출처 B",
                  "데이터 출처 C"
                ]
              },
              {
                "label": "데이터 및 요구사항 분석"
              },
              {
                "label": "정의된 시스템 요구사항"
              }
            ]
          },
          {
            "type": "heading",
            "text": "주요 과제 파악"
          },
          {
            "type": "list",
            "items": [
              "데이터 구조와 형식의 차이.",
              "누락되거나 불일치하거나 유효하지 않은 기록.",
              "서로 다른 데이터셋 간의 관계.",
              "일관된 KPI 계산 방식의 필요성."
            ]
          },
          {
            "type": "heading",
            "text": "요구사항 정의"
          },
          {
            "type": "paragraph",
            "text": "분석과 회사와의 논의를 바탕으로 데이터 수집, 검증, 변환, KPI 계산 및 대화형 시각화에 필요한 핵심 요구사항을 파악했습니다."
          },
          {
            "type": "paragraph",
            "text": "이러한 분석 결과는 시스템 설계의 토대가 되었으며 개발 과정의 의사결정을 이끌었습니다."
          }
        ]
      },
      "design": {
        "label": "설계",
        "title": "연결을 설계하다",
        "number": "03 · 설계",
        "layout": "design",
        "blocks": [
          {
            "type": "paragraph",
            "text": "요구사항을 정의한 후, 우리 팀은 분산된 데이터를 의미 있고 접근하기 쉬운 정보로 변환할 수 있는 시스템을 설계하는 데 집중했습니다."
          },
          {
            "type": "paragraph",
            "text": "A-Spec은 원시 데이터를 받아들이는 단계부터 활용 가능한 인사이트를 제공하는 단계까지 각 구성 요소가 명확한 역할을 수행하는 구조화된 데이터 파이프라인을 중심으로 설계되었습니다."
          },
          {
            "type": "heading",
            "text": "시스템 아키텍처"
          },
          {
            "type": "flow",
            "label": "시스템 아키텍처",
            "steps": [
              {
                "label": "일반 데이터 출처"
              },
              {
                "label": "Excel",
                "annotation": {
                  "title": "데이터 입력:",
                  "text": "여러 출처의 데이터를 Excel 파일을 통해 수집합니다."
                }
              },
              {
                "label": "Python",
                "annotation": {
                  "title": "데이터 처리:",
                  "text": "Python을 사용하여 데이터를 수집, 검증, 정제 및 변환합니다."
                }
              },
              {
                "label": "SQL 데이터베이스",
                "annotation": {
                  "title": "데이터 저장:",
                  "text": "처리된 데이터를 통합 SQL 데이터베이스에 체계적으로 저장합니다."
                }
              },
              {
                "label": "Power BI",
                "annotation": {
                  "title": "데이터 시각화:",
                  "text": "Power BI를 사용하여 KPI를 계산하고 분석하며 대화형 대시보드로 제공합니다."
                }
              },
              {
                "label": "의미 있는 인사이트"
              }
            ],
            "variant": "architecture"
          },
          {
            "type": "heading",
            "text": "사용자 중심 설계"
          },
          {
            "type": "paragraph",
            "text": "데이터 처리뿐 아니라 복잡한 정보를 더 쉽게 이해할 수 있는 인터페이스를 만드는 데 집중했습니다."
          },
          {
            "type": "paragraph",
            "text": "초기 목업 제작, 피드백 수렴 및 디자인 개선을 통해 기능성, 명확성, 사용 편의성이 균형을 이루는 대시보드를 만들고자 했습니다."
          },
          {
            "type": "flow",
            "label": "사용자 중심 설계",
            "steps": [
              {
                "label": "목업"
              },
              {
                "label": "피드백"
              },
              {
                "label": "개선"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "이 설계는 기술적 처리 과정과 실제 사용자 요구를 연결하여 원시 데이터를 의미 있는 인사이트로 전환합니다."
          }
        ]
      },
      "development": {
        "label": "개발",
        "title": "설계를 현실로 구현하다",
        "number": "04 · 개발",
        "layout": "development",
        "blocks": [
          {
            "type": "paragraph",
            "text": "명확한 시스템 설계를 바탕으로 우리 팀은 요구사항과 개념을 실제로 작동하는 솔루션으로 구현하기 시작했습니다. 각 구성 요소는 고유한 역할을 수행하면서 A-Spec의 전체 기능에 기여하도록 개발되었습니다."
          },
          {
            "type": "cards",
            "variant": "technology",
            "items": [
              {
                "title": "데이터 파이프라인 구축",
                "text": "Python을 사용하여 여러 출처의 데이터를 수집하고 검증하며 일관되고 구조화된 형식으로 변환하는 데이터 파이프라인을 개발했습니다.",
                "kicker": "Python"
              },
              {
                "title": "데이터베이스 통합",
                "text": "SQL 데이터베이스를 사용하여 처리된 데이터를 정리하고 분석 및 시각화를 위한 통합 기반을 마련했습니다.",
                "kicker": "SQL"
              },
              {
                "title": "대시보드 개발",
                "text": "Power BI를 사용하여 KPI 계산, 성과 비교 및 대화형 시각화를 개발함으로써 정보를 더 쉽게 이해하고 활용할 수 있도록 했습니다.",
                "kicker": "Power BI"
              },
              {
                "title": "협업 개발",
                "text": "개발 과정에서 Git과 GitHub를 사용하여 소스 코드를 관리하고 변경 사항을 추적하며 다양한 시스템 구성 요소를 협업하여 개발했습니다.",
                "kicker": "Git & GitHub"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "이러한 구성 요소를 연결하여 A-Spec을 초기 아이디어에서 실제로 작동하는 개념 검증(PoC) 시스템으로 발전시켰습니다."
          }
        ]
      },
      "testing": {
        "label": "테스트",
        "title": "테스트를 통해 신뢰를 쌓다",
        "number": "05 · 테스트",
        "layout": "testing",
        "blocks": [
          {
            "type": "paragraph",
            "text": "시스템의 가치는 제공하는 정보의 가치에 달려 있습니다. A-Spec의 신뢰성을 높이기 위해 우리 팀은 개발 과정에 테스트를 포함하여 시스템 기능, 데이터 품질 및 신뢰성을 평가했습니다."
          },
          {
            "type": "flow",
            "label": "테스트를 통해 신뢰를 쌓다",
            "steps": [
              {
                "label": "테스트 입력"
              },
              {
                "label": "실행"
              },
              {
                "label": "비교"
              },
              {
                "label": "평가"
              }
            ]
          },
          {
            "type": "cards",
            "variant": "methods",
            "items": [
              {
                "title": "자동화 테스트",
                "text": "pytest를 사용하여 개별 구성 요소의 동작을 검증하고 실제 출력과 예상 결과를 비교하는 자동화 테스트 케이스를 개발했습니다."
              },
              {
                "title": "데이터 검증 테스트",
                "text": "테스트 데이터셋을 사용하여 데이터 처리 파이프라인 전반에서 시스템이 유효한 데이터, 불완전한 데이터 및 불일치하는 데이터를 어떻게 처리하는지 평가했습니다."
              },
              {
                "title": "통합 테스트",
                "text": "데이터 처리, 데이터베이스 연결 및 대시보드 통합을 포함하여 서로 다른 시스템 구성 요소가 함께 어떻게 동작하는지 확인하는 통합 점검을 수행했습니다."
              }
            ]
          },
          {
            "type": "heading",
            "text": "테스트 문서화"
          },
          {
            "type": "cards",
            "variant": "documents",
            "items": [
              {
                "title": "소프트웨어 테스트 계획서(STP)"
              },
              {
                "title": "소프트웨어 테스트 보고서(STR)"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "소프트웨어 테스트 계획서(STP)와 소프트웨어 테스트 보고서(STR)를 통해 테스트 목표, 절차 및 관찰된 결과를 체계적으로 기록했습니다."
          },
          {
            "type": "paragraph",
            "text": "테스트를 통해 문제를 파악하고 시스템 신뢰성을 개선하며 향후 개선을 위한 기반을 마련하고자 했습니다."
          }
        ]
      },
      "maintain": {
        "label": "유지보수 및 개선",
        "title": "첫 번째 버전을 넘어",
        "number": "06 · 유지보수 및 개선",
        "layout": "maintain",
        "blocks": [
          {
            "type": "paragraph",
            "text": "A-Spec의 완성은 지속적인 개선 가능성의 시작을 의미합니다. 데이터와 요구사항, 사용자 요구가 변화함에 따라 시스템도 함께 발전해야 합니다."
          },
          {
            "type": "heading",
            "text": "지속적인 개선"
          },
          {
            "type": "paragraph",
            "text": "향후 개선은 사용자 피드백, 시스템 성능 및 변화하는 요구사항을 바탕으로 이루어질 수 있습니다. 개선할 부분을 파악하고 기존 기능을 보완하며 새로운 변경 사항을 평가함으로써 A-Spec은 시간이 지남에 따라 더욱 신뢰할 수 있고 효율적이며 유연한 시스템으로 발전할 수 있습니다."
          },
          {
            "type": "cycle",
            "label": "지속적인 개선",
            "steps": [
              "피드백 수집",
              "개선 기회 파악",
              "개선 사항 구현",
              "결과 평가"
            ]
          },
          {
            "type": "heading",
            "text": "향후 개선 방향"
          },
          {
            "type": "list",
            "items": [
              "데이터 검증 및 오류 처리 개선.",
              "추가 데이터 출처 지원 확대.",
              "변화하는 비즈니스 요구사항에 맞춘 KPI 계산 방식 개선.",
              "사용자 피드백을 바탕으로 대시보드 사용 편의성 향상.",
              "시스템 성능 및 유지보수성 개선."
            ]
          },
          {
            "type": "paragraph",
            "text": "A-Spec은 개념 검증(PoC) 시스템으로 개발되었으며 향후 개선을 위한 기반을 제공합니다."
          },
          {
            "type": "paragraph",
            "text": "우리는 의미 있는 솔루션을 만드는 일이 단순히 제품을 제공하는 것이 아니라 성장 가능성을 갖춘 결과물을 만드는 것이라고 믿습니다."
          }
        ]
      },
      "about": {
        "label": "팀 소개",
        "title": "네 사람, 하나의 목표.",
        "number": "팀 소개",
        "layout": "about",
        "blocks": [
          {
            "type": "paragraph",
            "text": "우리는 Kennesaw State University의 4학년 학생 네 명으로, 배운 지식을 활용하여 실제 문제를 해결한다는 공동의 목표를 위해 모였습니다."
          },
          {
            "type": "paragraph",
            "text": "A-Spec은 단순한 기술 프로젝트 이상의 의미를 지닙니다. 학생으로서의 여정에서 경험한 협업, 호기심, 도전과 성장을 담고 있습니다."
          },
          {
            "type": "paragraph",
            "text": "각 팀원은 서로 다른 관점과 역량, 아이디어를 프로젝트에 더했습니다. 우리는 함께 어려움을 해결하고 의사결정을 내리며 피드백에 적응하고 아이디어를 의미 있는 솔루션으로 발전시키는 방법을 배웠습니다."
          },
          {
            "type": "heading",
            "text": "팀 소개"
          },
          {
            "type": "cards",
            "variant": "team",
            "items": [
              {
                "title": "Saja Plath",
                "initial": "SP",
                "text": "Power BI 개발자"
              },
              {
                "title": "Khoa Tran",
                "initial": "KT",
                "text": "Python 개발자"
              },
              {
                "title": "Kaylie Le",
                "initial": "KL",
                "text": "문서화 및 소프트웨어 테스트"
              },
              {
                "title": "Leandro Cherulli",
                "initial": "LC",
                "text": "SQL 개발자"
              }
            ]
          },
          {
            "type": "heading",
            "text": "우리의 여정"
          },
          {
            "type": "paragraph",
            "text": "학부 과정을 마무리하는 시점에서 A-Spec은 우리가 배운 것과 함께 이루어 낼 수 있는 것을 보여주는 결과물입니다."
          },
          {
            "type": "paragraph",
            "text": "우리는 이제 막 전문적인 커리어를 시작하는 단계에 있지만, 의미 있는 기술은 사람을 이해하고 문제를 파악하며 더 나은 것을 만들고자 하는 의지에서 시작된다는 믿음을 공유합니다."
          },
          {
            "type": "closing",
            "text": "함께 만들고, 함께 배우며, 다음 여정을 준비합니다."
          }
        ]
      }
    }
  }
};
