<div align="center">

<img width="100%" alt="Piyush Verma, Infrastructure and Platform Automation Engineer" src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:1d4ed8,100:06b6d4&height=220&section=header&text=Piyush%20Verma&fontSize=56&fontColor=ffffff&animation=fadeIn&fontAlignY=36&desc=Infrastructure%20and%20Platform%20Automation%20Engineer&descSize=20&descAlignY=58" />

<img alt="ServiceNow and Ansible, connected end to end" src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&duration=3000&pause=900&color=38BDF8&center=true&vCenter=true&width=760&height=50&lines=ServiceNow+%2B+Ansible%2C+connected+end+to+end;From+catalog+request+to+closed+change;Self-healing+infrastructure+on+Linux+and+Windows;Automation+with+approvals+and+an+audit+trail" />

[![OpsAtlas](https://img.shields.io/badge/OpsAtlas-1d4ed8?style=for-the-badge&logo=readthedocs&logoColor=white)](https://www.opsatlas.dev/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0a66c2?style=for-the-badge)](https://linkedin.com/in/piyushv080)
[![Email](https://img.shields.io/badge/Email-0891b2?style=for-the-badge&logo=gmail&logoColor=white)](mailto:piyushv080@gmail.com)

<table>
<tr>
<td align="center" width="25%"><h3>5+ years</h3>in infrastructure automation</td>
<td align="center" width="25%"><h3>500+ servers</h3>in an automated estate</td>
<td align="center" width="25%"><h3>5 engineers</h3>led as Tech Lead</td>
<td align="center" width="25%"><h3>30+ hours</h3>of manual work saved a week</td>
</tr>
</table>

</div>

## 👋 About me

I build the automation layer between infrastructure and ITSM, so a request raised in **ServiceNow** is approved, executed by **Ansible** and closed with a full audit trail.

I've delivered this for pharma, healthcare, retail and telecom, including **GxP and SOX regulated** environments.

```yaml
name: Piyush Verma
role: Infrastructure Automation Developer
location: Hyderabad, India
focus: [ServiceNow, Ansible AAP/AWX, AWS, GitHub Actions]
automates: [service requests, incidents, changes, ad hoc tasks, app deployments]
exploring: [ServiceNow Fluent SDK, agentic AI for IT operations]
```

## ⚡ How I automate

```mermaid
flowchart LR
    SR[Service request] --> F
    INC[Incident] --> F
    CHG[Change task] --> F
    ADH[Ad hoc automation] --> S
    APP[Application<br/>deployment] --> S

    F[ServiceNow Flow Designer<br/>validate and approve] --> A
    S[AWX survey form<br/>pick options and run] --> A

    G[GitHub Actions<br/>and Artifactory] -.->|tested content| A
    V[CyberArk] -.->|credentials| A

    A[Ansible AAP / AWX<br/>roles and playbooks]
    A --> LIN[Linux servers]
    A --> WIN[Windows servers]
    A --> CLD[Cloud<br/>AWS and Azure]
    A --> API[APIs]
    A --> APS[Applications]

    LIN --> R[Results, close notes<br/>and audit trail]
    WIN --> R
    CLD --> R
    API --> R
    APS --> R

    classDef start fill:#0e7490,stroke:#67e8f9,color:#ffffff
    classDef snow fill:#065f46,stroke:#34d399,color:#ffffff
    classDef run fill:#1d4ed8,stroke:#93c5fd,color:#ffffff
    classDef target fill:#6d28d9,stroke:#c4b5fd,color:#ffffff
    classDef support fill:#334155,stroke:#94a3b8,color:#ffffff
    class SR,INC,CHG,ADH,APP start
    class F,R snow
    class S,A run
    class LIN,WIN,CLD,API,APS target
    class G,V support
```

| Starts from | What gets automated |
|---|---|
| 🎫 **Service request** | VM provisioning, DNS records, SFTP accounts and access requests |
| 🚨 **Incident** | CPU, memory, disk and swap remediation, plus recurring-incident detection |
| 🔄 **Change task** | Cloud migration steps, storage expansion and server decommissioning |
| ⚙️ **Ad hoc** | Health checks, clean-up jobs, agent installs and reports |
| 📦 **Application deployment** | JBoss deployment with load balancer steps, run from one form |

## 🛠️ Tech stack

<div align="center">

<img alt="Ansible, AWS, Azure, Kubernetes, Docker, Terraform, Python, PowerShell, Bash, JavaScript, TypeScript, FastAPI, GitHub Actions, GitLab, Linux, Red Hat, Nginx, PostgreSQL" src="https://skillicons.dev/icons?i=ansible,aws,azure,kubernetes,docker,terraform,python,powershell,bash,js,ts,fastapi,githubactions,gitlab,linux,redhat,nginx,postgres&perline=9" />

</div>

| Area | What I work with |
|---|---|
| **ServiceNow** | Flow Designer, IntegrationHub, Service Catalog, MID Server, CMDB, Fluent SDK |
| **Ansible** | AAP, AWX, roles, collections, dynamic inventory, execution environments |
| **Cloud** | AWS (EC2, S3, IAM, STS, MGN), Azure, Entra ID, Oracle Cloud |
| **Delivery and security** | GitHub Actions, GitLab CI/CD, JFrog Artifactory, CyberArk |
| **Scripting** | Python, PowerShell, Bash, JavaScript, REST APIs |

## 🚀 Featured repositories

| Repository | What it covers |
|---|---|
| [**servicenow-platform-automation**](https://github.com/piyushv080/servicenow-platform-automation) | ServiceNow automation with Ansible and GitHub Actions: CMDB, incidents and update sets |
| [**devops-platform-engineering-portfolio**](https://github.com/piyushv080/devops-platform-engineering-portfolio) | Hands-on projects in infrastructure automation, observability and ITSM integration |
| [**snowflake-platform-automation**](https://github.com/piyushv080/snowflake-platform-automation) | Ansible/AWX automation for Snowflake, with AI-assisted diagnosis and human-approved simulated remediation (in development) |
| [**ansible-playbooks-development**](https://github.com/piyushv080/ansible-playbooks-development) | My Ansible practice lab, from YAML basics to server playbooks |
| [**PowerShell_Advanced_Script**](https://github.com/piyushv080/PowerShell_Advanced_Script) | PowerShell for health checks, ServiceNow incidents over REST, SQL, vCenter and Excel reports |

## 📚 OpsAtlas, my learning site

[**OpsAtlas**](https://www.opsatlas.dev/) is a free site I built and run to teach platform engineering and automation.

- **170 lessons** across scripting, cloud, DevOps, ServiceNow and AI automation
- **Browser workspace** with Linux, Python and Ansible, with nothing to install
- **Daily challenges**, learning paths and everyday developer tools

## 💼 Experience

| Company | Role | Period |
|---|---|---|
| **Sanofi** | Infrastructure Automation Developer, Automation CoE | 2025 to present |
| **Cognizant** | Tech Lead, Automation Professional Services | 2024 to 2025 |
| **HCLTech** | Senior Analyst, Cloud Autonomics CoE | 2021 to 2024 |

## 🏅 Certifications

<div align="center">

**ServiceNow micro-certifications**

[![ServiceNow micro-certification: CMDB Health, 2026](https://img.shields.io/badge/CMDB_Health-2026-16a34a?style=for-the-badge&labelColor=0f172a)](https://learning.servicenow.com/lxp/en/pages/nl-public-resume?id=nl_public&user=piyushv080667940)
[![ServiceNow micro-certification: Predictive Intelligence, 2026](https://img.shields.io/badge/Predictive_Intelligence-2026-16a34a?style=for-the-badge&labelColor=0f172a)](https://learning.servicenow.com/lxp/en/pages/nl-public-resume?id=nl_public&user=piyushv080667940)
[![ServiceNow micro-certification: Integration Hub, 2024](https://img.shields.io/badge/Integration_Hub-2024-16a34a?style=for-the-badge&labelColor=0f172a)](https://learning.servicenow.com/lxp/en/pages/nl-public-resume?id=nl_public&user=piyushv080667940)
[![ServiceNow micro-certification: Flows, 2024](https://img.shields.io/badge/Flows-2024-16a34a?style=for-the-badge&labelColor=0f172a)](https://learning.servicenow.com/lxp/en/pages/nl-public-resume?id=nl_public&user=piyushv080667940)

**Also earned**

[![ServiceNow Certified Application Developer, earned 2025](https://img.shields.io/badge/ServiceNow_CAD-earned_2025-0891b2?style=for-the-badge&labelColor=0f172a)](https://www.credly.com/badges/86d006be-679a-43b5-9b2f-4241622df460)
[![ServiceNow Certified System Administrator, earned 2024](https://img.shields.io/badge/ServiceNow_CSA-earned_2024-0891b2?style=for-the-badge&labelColor=0f172a)](https://www.credly.com/badges/1671f494-630a-4f10-a59b-d430052b5f84)
[![AWS Certified Cloud Practitioner, earned 2022](https://img.shields.io/badge/AWS_Cloud_Practitioner-earned_2022-f59e0b?style=for-the-badge&labelColor=0f172a)](https://www.credly.com/badges/3998f866-79d5-4348-9bf8-2d631403e681)
[![Red Hat Ansible Automation Ascend, earned 2022](https://img.shields.io/badge/Red_Hat_Ansible_Ascend-earned_2022-dc2626?style=for-the-badge&labelColor=0f172a)](https://www.linkedin.com/posts/piyushv080_ansible-automation-platform-activity-6976056795127525378-F0hi)

</div>

<div align="center">

<sub>All code here is written independently in personal development environments. No employer or client code is published.</sub>

<img width="100%" alt="" src="https://capsule-render.vercel.app/api?type=waving&color=0:06b6d4,50:1d4ed8,100:0f172a&height=100&section=footer" />

</div>
