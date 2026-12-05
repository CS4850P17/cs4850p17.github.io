# A-Spec --- Website Content

## Integration instructions (not visitor-facing)

-   Preserve the existing Galaxy navigation, visual theme, responsive behavior, animations, Home button and EN \| KO selector. Follow SPEC.md and PLAN.md.
-   Render only the selected language. Store both versions locally, separately from navigation logic. Do not use a translation API.
-   Use the approved English copy and corresponding Korean draft below. Layout instructions are not visible copy. Use existing CSS and simple HTML/CSS or SVG diagrams; no new dependencies.
-   Refer to the sponsor only as "the company" (회사 in Korean). Do not disclose its name, industry, products, internal operations, real data, credentials or infrastructure. Use only approved anonymized visuals. Do not invent metrics or test results.
-   Korean copy requires fluent-speaker review; all content requires team/company approval before public deployment. Team names and university affiliation should also be confirmed for public use.
-   Translate visible controls, diagram labels and accessibility labels consistently. Preserve selected section on language changes. Do not duplicate full paragraphs in cards if the same information is already presented visually.

## 0. Hero Section

### EN

A-Spec

**Better Data. Smarter Decisions.**

A centralized KPI dashboard designed to bring scattered data together, simplify performance analysis, and support informed decisions.

Scroll to explore

### KO

A-Spec

**더 나은 데이터. 더 현명한 의사결정.**

분산된 데이터를 한곳에 모아 성과 분석을 간소화하고 합리적인 의사결정을 지원하도록 설계된 통합 KPI 대시보드입니다.

스크롤하여 자세히 보기

### Layout

Preserve the full-screen Hero. Display the product name, two-line slogan, short introduction and scroll indicator. Keep EN \| KO accessible.

## 1. A-Spec --- Overview

### EN

### Why A-Spec?

In today's world, data is one of the most valuable resources an organization has. It is continuously collected to measure performance, compare results, and support decision-making. As organizations grow, so do the volume and complexity of their data.

Imagine having to navigate multiple files, compare different records, and manually calculate results just to determine whether a single performance target has been met. This process can be time-consuming, inefficient, and prone to human error.

A-Spec was created to address this challenge by bringing scattered data together, simplifying performance analysis, and helping users make more informed decisions.

**Better Data. Smarter Decisions.**

### KO

### 왜 A-Spec인가요?

오늘날 데이터는 조직이 보유한 가장 가치 있는 자원 중 하나입니다. 성과를 측정하고 결과를 비교하며 의사결정을 지원하기 위해 데이터는 지속적으로 수집됩니다. 조직이 성장할수록 데이터의 양과 복잡성도 증가합니다.

단 하나의 성과 목표가 달성되었는지 확인하기 위해 여러 파일을 열고, 서로 다른 기록을 비교하며, 결과를 수작업으로 계산해야 한다고 생각해 보세요. 이러한 과정은 시간이 많이 걸리고 비효율적이며 인적 오류가 발생하기 쉽습니다.

A-Spec은 분산된 데이터를 통합하고 성과 분석을 간소화하여 사용자가 더 합리적인 의사결정을 내릴 수 있도록 이러한 문제를 해결하기 위해 개발되었습니다.

**더 나은 데이터. 더 현명한 의사결정.**

### Layout

Storytelling layout with readable paragraphs, generous spacing and a closing slogan. Keep the overview distinct from the Hero.

## 2. Planning

### EN

### From Challenges to Objectives

Our goal was to develop a centralized KPI dashboard that simplifies the process of collecting, processing, and analyzing data from multiple sources.

Rather than requiring users to manually navigate different files and calculate performance metrics, we envisioned a unified system that brings information together and presents meaningful insights through an interactive dashboard.

### Project Objectives

-   **Data Integration:** Bring data from multiple sources into a unified environment.
-   **Data Validation:** Identify inconsistent, incomplete, or invalid data before analysis.
-   **KPI Standardization:** Apply consistent calculation methods across different datasets.
-   **Performance Monitoring:** Enable users to compare actual performance against established targets.
-   **Interactive Visualization:** Present complex information through clear, accessible, and interactive visuals.
-   **Decision Support:** Reduce manual effort and help users make more informed decisions.

### KO

### 과제에서 목표로

우리의 목표는 여러 출처의 데이터를 수집하고 처리하며 분석하는 과정을 간소화하는 통합 KPI 대시보드를 개발하는 것이었습니다.

사용자가 여러 파일을 직접 확인하고 성과 지표를 계산하는 대신, 정보를 한곳에 모아 대화형 대시보드를 통해 의미 있는 인사이트를 제공하는 통합 시스템을 구상했습니다.

### 프로젝트 목표

-   **데이터 통합:** 여러 출처의 데이터를 하나의 통합 환경으로 모읍니다.
-   **데이터 검증:** 분석 전에 불일치하거나 불완전하거나 유효하지 않은 데이터를 식별합니다.
-   **KPI 표준화:** 서로 다른 데이터셋에 일관된 계산 방식을 적용합니다.
-   **성과 모니터링:** 실제 성과와 설정된 목표를 비교할 수 있도록 합니다.
-   **대화형 시각화:** 복잡한 정보를 명확하고 이해하기 쉬운 대화형 시각 자료로 제공합니다.
-   **의사결정 지원:** 수작업을 줄이고 더 합리적인 의사결정을 지원합니다.

### Layout

Introduction followed by six objective cards with simple icons. Responsive grid; stack on narrow screens. These are objectives, not claims of verified outcomes.

## 3. Analysis

### EN

### Understanding Before Building

Before designing A-Spec, our team needed to understand the available data, its structure, and the requirements of the company. Bringing information together requires more than simply combining files. It requires understanding what the data represents and how it can be used meaningfully.

### Understanding the Data

Our team examined data from multiple enterprise data sources and Excel files to understand their structures, formats, and relationships.

### Identifying Challenges

-   Differences in data structures and formats.
-   Missing, inconsistent, or invalid records.
-   Relationships between different datasets.
-   The need for consistent KPI calculation methods.

### Defining Requirements

Based on our analysis and discussions with the company, we identified the essential requirements for data ingestion, validation, transformation, KPI calculation, and interactive visualization.

These findings established the foundation for the system design and guided our development decisions.

### KO

### 개발에 앞서 이해하기

A-Spec을 설계하기 전에 우리 팀은 사용 가능한 데이터와 그 구조, 그리고 회사의 요구사항을 이해해야 했습니다. 정보를 통합하는 일은 단순히 파일을 합치는 것 이상입니다. 데이터가 무엇을 의미하고 어떻게 활용될 수 있는지 이해해야 합니다.

### 데이터 이해

우리 팀은 여러 기업 데이터 출처와 Excel 파일을 검토하여 데이터의 구조, 형식 및 상호 관계를 파악했습니다.

### 주요 과제 파악

-   데이터 구조와 형식의 차이.
-   누락되거나 불일치하거나 유효하지 않은 기록.
-   서로 다른 데이터셋 간의 관계.
-   일관된 KPI 계산 방식의 필요성.

### 요구사항 정의

분석과 회사와의 논의를 바탕으로 데이터 수집, 검증, 변환, KPI 계산 및 대화형 시각화에 필요한 핵심 요구사항을 파악했습니다.

이러한 분석 결과는 시스템 설계의 토대가 되었으며 개발 과정의 의사결정을 이끌었습니다.

### Layout

Use paragraphs and a conceptual flow: Data Source A / B / C → Data & Requirements Analysis → Defined System Requirements. Korean labels: 데이터 출처 A / B / C → 데이터 및 요구사항 분석 → 정의된 시스템 요구사항. Use the challenges as a compact list. No actual source system identifiers or field names.

## 4. Design

### EN

### Designing the Connection

With the requirements established, our team focused on designing a system that could transform disconnected data into meaningful and accessible information.

A-Spec was designed around a structured data pipeline, where each component has a specific responsibility, from receiving raw data to presenting actionable insights.

### System Architecture

-   **Data Input:** Collect data from multiple sources through Excel files.
-   **Data Processing:** Use Python to ingest, validate, clean, and transform incoming data.
-   **Data Storage:** Organize processed data within a unified SQL database.
-   **Data Visualization:** Use Power BI to calculate, analyze, and present KPIs through interactive dashboards.

### User-Centered Design

Beyond data processing, our team focused on creating an interface that makes complex information easier to understand.

Through initial mockups, feedback, and design revisions, we aimed to create a dashboard that balances functionality, clarity, and ease of use.

The design connects technical processes with practical user needs, turning raw information into meaningful insights.

### KO

### 연결을 설계하다

요구사항을 정의한 후, 우리 팀은 분산된 데이터를 의미 있고 접근하기 쉬운 정보로 변환할 수 있는 시스템을 설계하는 데 집중했습니다.

A-Spec은 원시 데이터를 받아들이는 단계부터 활용 가능한 인사이트를 제공하는 단계까지 각 구성 요소가 명확한 역할을 수행하는 구조화된 데이터 파이프라인을 중심으로 설계되었습니다.

### 시스템 아키텍처

-   **데이터 입력:** 여러 출처의 데이터를 Excel 파일을 통해 수집합니다.
-   **데이터 처리:** Python을 사용하여 데이터를 수집, 검증, 정제 및 변환합니다.
-   **데이터 저장:** 처리된 데이터를 통합 SQL 데이터베이스에 체계적으로 저장합니다.
-   **데이터 시각화:** Power BI를 사용하여 KPI를 계산하고 분석하며 대화형 대시보드로 제공합니다.

### 사용자 중심 설계

데이터 처리뿐 아니라 복잡한 정보를 더 쉽게 이해할 수 있는 인터페이스를 만드는 데 집중했습니다.

초기 목업 제작, 피드백 수렴 및 디자인 개선을 통해 기능성, 명확성, 사용 편의성이 균형을 이루는 대시보드를 만들고자 했습니다.

이 설계는 기술적 처리 과정과 실제 사용자 요구를 연결하여 원시 데이터를 의미 있는 인사이트로 전환합니다.

### Layout

Make the conceptual architecture diagram the centerpiece: generic sources → Excel → Python → SQL database → Power BI → Meaningful Insights (의미 있는 인사이트). Use the four architecture descriptions as diagram annotations. Add a smaller Mockup → Feedback → Refinement (목업 → 피드백 → 개선) flow for user-centered design. No internal architecture details.

## 5. Development

### EN

### Bringing the Design to Life

With a clear system design in place, our team began turning requirements and concepts into a working solution. Each component was developed with a specific responsibility while contributing to the overall functionality of A-Spec.

### Building the Data Pipeline

Using Python, our team developed a data pipeline to ingest, validate, and transform data from multiple sources into a consistent and structured format.

### Integrating the Database

A SQL database was used to organize processed data and provide a centralized foundation for analysis and visualization.

### Developing the Dashboard

Using Power BI, our team developed KPI calculations, performance comparisons, and interactive visualizations to make information more accessible and meaningful.

### Collaborative Development

Throughout the development process, our team used Git and GitHub to manage source code, track changes, and collaborate on different system components.

By connecting these components, we brought A-Spec from an initial concept to a working proof of concept.

### KO

### 설계를 현실로 구현하다

명확한 시스템 설계를 바탕으로 우리 팀은 요구사항과 개념을 실제로 작동하는 솔루션으로 구현하기 시작했습니다. 각 구성 요소는 고유한 역할을 수행하면서 A-Spec의 전체 기능에 기여하도록 개발되었습니다.

### 데이터 파이프라인 구축

Python을 사용하여 여러 출처의 데이터를 수집하고 검증하며 일관되고 구조화된 형식으로 변환하는 데이터 파이프라인을 개발했습니다.

### 데이터베이스 통합

SQL 데이터베이스를 사용하여 처리된 데이터를 정리하고 분석 및 시각화를 위한 통합 기반을 마련했습니다.

### 대시보드 개발

Power BI를 사용하여 KPI 계산, 성과 비교 및 대화형 시각화를 개발함으로써 정보를 더 쉽게 이해하고 활용할 수 있도록 했습니다.

### 협업 개발

개발 과정에서 Git과 GitHub를 사용하여 소스 코드를 관리하고 변경 사항을 추적하며 다양한 시스템 구성 요소를 협업하여 개발했습니다.

이러한 구성 요소를 연결하여 A-Spec을 초기 아이디어에서 실제로 작동하는 개념 검증(PoC) 시스템으로 발전시켰습니다.

### Layout

Use four technology cards (Python, SQL, Power BI, Git & GitHub), each with the corresponding development paragraph. Optional compact timeline: Requirements → Design → Development → Integration (요구사항 → 설계 → 개발 → 통합). Do not imply production readiness.

## 6. Testing

### EN

### Building Confidence Through Testing

A system is only as valuable as the information it provides. To build confidence in A-Spec, our team incorporated testing into the development process to evaluate system functionality, data quality, and reliability.

### Automated Testing

Using pytest, our team developed automated test cases to verify the behavior of individual components and compare actual outputs against expected results.

### Data Validation Testing

Test datasets were used to evaluate how the system handles valid, incomplete, and inconsistent data throughout the data processing pipeline.

### Integration Testing

Our team performed integration checks to evaluate how different system components work together, including data processing, database connectivity, and dashboard integration.

### Testing Documentation

The testing process was documented through a Software Test Plan (STP) and Software Test Report (STR), providing a structured record of testing objectives, procedures, and observed results.

Through testing, our team aimed to identify issues, improve system reliability, and establish a foundation for future improvements.

### KO

### 테스트를 통해 신뢰를 쌓다

시스템의 가치는 제공하는 정보의 가치에 달려 있습니다. A-Spec의 신뢰성을 높이기 위해 우리 팀은 개발 과정에 테스트를 포함하여 시스템 기능, 데이터 품질 및 신뢰성을 평가했습니다.

### 자동화 테스트

pytest를 사용하여 개별 구성 요소의 동작을 검증하고 실제 출력과 예상 결과를 비교하는 자동화 테스트 케이스를 개발했습니다.

### 데이터 검증 테스트

테스트 데이터셋을 사용하여 데이터 처리 파이프라인 전반에서 시스템이 유효한 데이터, 불완전한 데이터 및 불일치하는 데이터를 어떻게 처리하는지 평가했습니다.

### 통합 테스트

데이터 처리, 데이터베이스 연결 및 대시보드 통합을 포함하여 서로 다른 시스템 구성 요소가 함께 어떻게 동작하는지 확인하는 통합 점검을 수행했습니다.

### 테스트 문서화

소프트웨어 테스트 계획서(STP)와 소프트웨어 테스트 보고서(STR)를 통해 테스트 목표, 절차 및 관찰된 결과를 체계적으로 기록했습니다.

테스트를 통해 문제를 파악하고 시스템 신뢰성을 개선하며 향후 개선을 위한 기반을 마련하고자 했습니다.

### Layout

Workflow: Test Input → Execute → Compare → Evaluate (테스트 입력 → 실행 → 비교 → 평가). Follow with testing-method cards and STP/STR documentation cards. No links to internal documents, fabricated pass rates, test counts or claims that all KPIs were verified.

## 7. Maintain & Improve

### EN

### Beyond the First Version

The completion of A-Spec marks the beginning of its potential for continuous improvement. As data, requirements, and user needs evolve, the system should evolve alongside them.

### Continuous Improvement

Future improvements can be guided by user feedback, system performance, and changing requirements. By identifying areas for improvement, refining existing features, and evaluating new changes, A-Spec can become more reliable, efficient, and adaptable over time.

### Future Opportunities

-   Improve data validation and error handling.
-   Expand support for additional data sources.
-   Adapt KPI calculations to changing business requirements.
-   Enhance dashboard usability based on user feedback.
-   Improve system performance and maintainability.

A-Spec was developed as a proof of concept, providing a foundation upon which future improvements can be built.

We believe that building a meaningful solution is not simply about delivering a product, but creating something that has the potential to grow.

### KO

### 첫 번째 버전을 넘어

A-Spec의 완성은 지속적인 개선 가능성의 시작을 의미합니다. 데이터와 요구사항, 사용자 요구가 변화함에 따라 시스템도 함께 발전해야 합니다.

### 지속적인 개선

향후 개선은 사용자 피드백, 시스템 성능 및 변화하는 요구사항을 바탕으로 이루어질 수 있습니다. 개선할 부분을 파악하고 기존 기능을 보완하며 새로운 변경 사항을 평가함으로써 A-Spec은 시간이 지남에 따라 더욱 신뢰할 수 있고 효율적이며 유연한 시스템으로 발전할 수 있습니다.

### 향후 개선 방향

-   데이터 검증 및 오류 처리 개선.
-   추가 데이터 출처 지원 확대.
-   변화하는 비즈니스 요구사항에 맞춘 KPI 계산 방식 개선.
-   사용자 피드백을 바탕으로 대시보드 사용 편의성 향상.
-   시스템 성능 및 유지보수성 개선.

A-Spec은 개념 검증(PoC) 시스템으로 개발되었으며 향후 개선을 위한 기반을 제공합니다.

우리는 의미 있는 솔루션을 만드는 일이 단순히 제품을 제공하는 것이 아니라 성장 가능성을 갖춘 결과물을 만드는 것이라고 믿습니다.

### Layout

Continuous improvement cycle around A-Spec: Collect Feedback → Identify Opportunities → Implement Improvements → Evaluate Results → repeat. Korean: 피드백 수집 → 개선 기회 파악 → 개선 사항 구현 → 결과 평가. Present the five future opportunities as compact cards or a list. Do not imply an ongoing maintenance commitment.

## 8. About Us

### EN

### Four Minds. One Shared Purpose.

We are four senior students from Kennesaw State University, brought together by a shared goal: to apply what we have learned to solve a real-world problem.

A-Spec represents more than a technical project. It represents our collaboration, curiosity, challenges, and growth throughout our journey as students.

Each team member brought different perspectives, skills, and ideas to the project. Together, we learned to navigate challenges, make decisions, adapt to feedback, and turn an idea into a meaningful solution.

### Meet Our Team

-   Kay
-   Khoa
-   Saja
-   Leandro

### Our Journey

As we approach the end of our undergraduate journey, A-Spec stands as a reflection of what we have learned and what we can accomplish together.

We may be at the beginning of our professional careers, but we share a belief that meaningful technology begins with understanding people, identifying problems, and having the willingness to build something better.

**Built together. Learned together. Ready for what comes next.**

### KO

### 네 사람, 하나의 목표.

우리는 Kennesaw State University의 4학년 학생 네 명으로, 배운 지식을 활용하여 실제 문제를 해결한다는 공동의 목표를 위해 모였습니다.

A-Spec은 단순한 기술 프로젝트 이상의 의미를 지닙니다. 학생으로서의 여정에서 경험한 협업, 호기심, 도전과 성장을 담고 있습니다.

각 팀원은 서로 다른 관점과 역량, 아이디어를 프로젝트에 더했습니다. 우리는 함께 어려움을 해결하고 의사결정을 내리며 피드백에 적응하고 아이디어를 의미 있는 솔루션으로 발전시키는 방법을 배웠습니다.

### 팀 소개

-   Kay
-   Khoa
-   Saja
-   Leandro

### 우리의 여정

학부 과정을 마무리하는 시점에서 A-Spec은 우리가 배운 것과 함께 이루어 낼 수 있는 것을 보여주는 결과물입니다.

우리는 이제 막 전문적인 커리어를 시작하는 단계에 있지만, 의미 있는 기술은 사람을 이해하고 문제를 파악하며 더 나은 것을 만들고자 하는 의지에서 시작된다는 믿음을 공유합니다.

**함께 만들고, 함께 배우며, 다음 여정을 준비합니다.**

### Layout

Centered introduction, four equal team cards with initials and names, then Our Journey and closing statement. Card label: Project Team Member / 프로젝트 팀원. No invented individual roles, photos or personal details. Confirm consent before publication.

## Shared UI labels

  ------------------------------------------------------------------------------
  English                                Korean
  -------------------------------------- ---------------------------------------
  Home                                   홈

  A-Spec                                 A-Spec

  Planning                               기획

  Analysis                               분석

  Design                                 설계

  Development                            개발

  Testing                                테스트

  Maintain & Improve                     유지보수 및 개선

  About Us                               팀 소개

  Scroll to explore                      스크롤하여 자세히 보기

  Select a node to explore the project   노드를 선택하여 프로젝트를 살펴보세요

  English                                영어

  Korean                                 한국어
  ------------------------------------------------------------------------------

Keep the EN and KO selector abbreviations unchanged. Translate any remaining existing visible UI labels consistently with the selected language.
