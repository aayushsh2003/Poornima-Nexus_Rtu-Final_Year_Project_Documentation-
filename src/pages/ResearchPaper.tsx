import React from 'react';
import DocumentViewer, { Page } from '../components/DocumentViewer';

export default function ResearchPaper() {
  const toc = [
    { id: 'abstract', label: 'Abstract' },
    { id: 'keywords', label: 'Keywords' },
    { id: 'intro', label: '1. Introduction' },
    { id: 'problem', label: '2. Problem Background' },
    { id: 'related', label: '3. Related Work' },
    { id: 'objectives', label: '4. Project Idea and Objectives' },
    { id: 'methodology', label: '5. Methodology' },
    { id: 'design', label: '6. Platform Design' },
    { id: 'results', label: '7. Results' },
    { id: 'discussion', label: '8. Discussion' },
    { id: 'conclusion', label: '9. Conclusion' },
    { id: 'future', label: '10. Future Scope' },
    { id: 'acknowledgments', label: 'Acknowledgments' },
    { id: 'references', label: 'References' },
  ];

  const totalPages = 5;

  return (
    <DocumentViewer title="Research Paper" toc={toc}>
      <div className="font-serif text-slate-900">
        {/* Page 1 */}
        <Page pageNumber={1} totalPages={totalPages}>
          <div className="text-center mb-16">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-8">
              Poornima College of Engineering • Department of Advance Computing
            </p>
            
            <h1 className="text-3xl font-bold mb-10 leading-tight max-w-3xl mx-auto">
              Poornima Nexus: A Community-Driven Platform for Enhancing Student Engagement in Open-Source Software Development
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
              <div className="flex flex-col">
                <span className="font-bold text-[14px]">Aayush Sharma</span>
                <span className="text-[11px] text-slate-500 italic">Poornima College of Engineering</span>
                <span className="text-[11px] text-accent">2022pcecaaayush001@poornima.org</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-[14px]">Divyam Upadhyay</span>
                <span className="text-[11px] text-slate-500 italic">Poornima College of Engineering</span>
                <span className="text-[11px] text-accent">2022pcecadivyam015@poornima.org</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-[14px]">Utkarsh Batham</span>
                <span className="text-[11px] text-slate-500 italic">Poornima College of Engineering</span>
                <span className="text-[11px] text-accent">2022pcecautkarsh058@poornima.org</span>
              </div>
            </div>

            <div className="flex justify-center gap-12 text-[10px] text-slate-400 border-y border-slate-100 py-4">
              <div>Final Year Project Documentation</div>
              <div>Session: 2025-26</div>
              <div>Location: Jaipur, India</div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 mb-16">
            <section id="abstract">
              <h2 className="text-sm font-bold uppercase tracking-widest border-b-2 border-slate-900 pb-1 mb-4">Abstract</h2>
              <p className="leading-relaxed text-justify text-[14px]">
                Open-source software development has become an important way for students to learn practical programming, collaboration, and problem-solving skills. However, many students face difficulty entering open-source communities because they do not know which projects to choose, how to contribute, or where to get guidance. To address this challenge, Poornima Nexus was developed as a community-driven platform for Poornima College of Engineering. The platform brings together curated projects, documentation, mentorship, and student engagement tools in one place. It was evaluated over a six-month period with around 100 students using surveys, skill assessments, and platform activity tracking. The findings were positive: student participation remained high, coding performance improved significantly, and users reported strong satisfaction with the platform. The study shows that when open-source learning is made structured and college-specific, students are more likely to participate and grow through the experience.
              </p>
            </section>

            <section id="keywords">
              <p className="text-[13px] leading-relaxed">
                <span className="font-bold italic">Keywords—</span> open-source software, student engagement, collaborative learning, mentorship, community-driven platform, engineering education, skill development.
              </p>
            </section>
          </div>

          <section id="intro">
            <h2 className="text-lg font-bold mb-4">1. Introduction</h2>
            <p className="mb-4 text-justify text-[15px]">
              Software development today requires more than textbook knowledge. Students need hands-on experience, teamwork, communication skills, and familiarity with real development workflows. Open-source projects offer all of these, but they are often difficult for beginners to approach. Large codebases, unclear documentation, and the fear of making mistakes in public can discourage students from participating.
            </p>
            <p className="text-justify text-[15px]">
              At Poornima College of Engineering, many students expressed interest in open-source work but lacked a proper starting point. This observation led to the creation of Poornima Nexus — a platform designed specifically to connect students with meaningful projects, clear guidance, and a supportive community. Instead of sending students to random external repositories, the platform gives them access to projects that are relevant to their institution and aligned with their learning level.
            </p>
          </section>
        </Page>

        {/* Page 2 */}
        <Page pageNumber={2} totalPages={totalPages}>
          <div className="space-y-12">
            <section id="problem">
              <h2 className="text-lg font-bold mb-4">2. Problem Background</h2>
              <p className="mb-4 text-justify text-[15px]">
                Although open-source participation can be highly beneficial, there are several practical barriers that prevent students from engaging consistently. The most common problems include:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-6 text-[14px]">
                <li>Difficulty finding beginner-friendly projects</li>
                <li>Lack of proper documentation</li>
                <li>Limited mentorship</li>
                <li>Confusion about version control and contribution workflows</li>
                <li>Fear of public mistakes or criticism</li>
                <li>Weak connection between classroom learning and real software development</li>
              </ul>
              <p className="text-justify text-[15px]">
                These issues are not unique to one institution. Many studies in engineering education report the same pattern: students are interested in open-source, but they often drop out early because the experience feels too complex or disconnected from their learning goals. Poornima Nexus was created to reduce these barriers by making the process simpler, more guided, and more meaningful.
              </p>
            </section>

            <section id="related">
              <h2 className="text-lg font-bold mb-4">3. Related Work</h2>
              <p className="mb-4 text-justify text-[15px]">
                Previous research has shown that open-source participation can improve coding ability, teamwork, motivation, and confidence. Students who work on real projects often develop a deeper understanding of software design and learn to solve problems in a more practical way. At the same time, other studies have shown that newcomers often struggle because the learning curve is steep and the support system is weak.
              </p>
              <p className="text-justify text-[15px]">
                Mentorship has been identified as one of the most effective ways to improve participation. When students receive guidance from experienced contributors, they are more likely to stay active and complete meaningful work. Similarly, workshops and structured onboarding programs have been shown to help beginners contribute faster. However, most earlier solutions focus on only one element — such as mentorship, documentation, or workshops — rather than combining all of them into a single platform.
              </p>
            </section>
          </div>
        </Page>

        {/* Page 3 */}
        <Page pageNumber={3} totalPages={totalPages}>
          <div className="space-y-12">
            <section id="objectives">
              <h2 className="text-lg font-bold mb-4">4. Project Idea and Objectives</h2>
              <p className="mb-4 text-justify text-[15px]">
                Poornima Nexus was built to solve a practical educational problem: how to help college students move from interest in open-source to actual contribution. The objectives of the project were:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-6 text-[14px]">
                <li>To create a curated open-source platform for Poornima students</li>
                <li>To improve student participation in meaningful development work</li>
                <li>To provide a guided environment for beginners</li>
                <li>To strengthen technical and collaborative skills</li>
                <li>To build a culture of contribution within the college</li>
              </ul>
            </section>

            <section id="methodology">
              <h2 className="text-lg font-bold mb-4">5. Methodology</h2>
              <p className="mb-4 text-justify text-[15px]">
                A mixed-methods approach was used to study the platform. This means both numerical data and student feedback were collected. Data collection included:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-6 text-[14px]">
                <li>Surveys to measure engagement and satisfaction</li>
                <li>Pre- and post-assessments to measure skill improvement</li>
                <li>Interviews and informal discussions to understand student experiences</li>
                <li>Platform usage data to track participation patterns</li>
              </ul>
              <p className="text-justify text-[15px]">
                Around 100 students participated in the study. Their activity was observed over a six-month period. The platform was evaluated not only on whether students joined, but also on whether they stayed active, improved their skills, and felt positive about the experience.
              </p>
            </section>
          </div>
        </Page>

        {/* Page 4 */}
        <Page pageNumber={4} totalPages={totalPages}>
          <div className="space-y-12">
            <section id="design">
              <h2 className="text-lg font-bold mb-4">6. Platform Design</h2>
              <p className="mb-6 text-justify text-[15px]">
                Poornima Nexus includes four main sections:
              </p>
              <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-lg border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-2">Projects</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">This page displays a curated list of open-source projects. The projects are not random; they are selected to match the college environment and student skill levels. Examples include the TPO portal, the Advance Computing department site, and the library platform.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-lg border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-2">Docs</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">The documentation section explains how to begin contributing. It includes guidance on Git, GitHub workflows, project setup, and contribution steps. This page is especially useful for beginners who are afraid of making mistakes.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-lg border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-2">Community</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">This section shows the team behind the platform and encourages interaction. It helps students see that real people are available to guide them, supporting a sense of belonging.</p>
                </div>
              </div>
            </section>

            <section id="results">
              <h2 className="text-lg font-bold mb-4">7. Results</h2>
              <p className="mb-6 text-justify text-[15px]">
                The results of the study were encouraging across three key dimensions:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="p-5 border border-slate-100 rounded-lg text-center">
                  <div className="text-2xl font-bold text-accent mb-1">75%</div>
                  <div className="text-[11px] font-bold uppercase text-slate-400">Monthly Engagement</div>
                </div>
                <div className="p-5 border border-slate-100 rounded-lg text-center">
                  <div className="text-2xl font-bold text-accent mb-1">30%</div>
                  <div className="text-[11px] font-bold uppercase text-slate-400">Skill Improvement</div>
                </div>
                <div className="p-5 border border-slate-100 rounded-lg text-center">
                  <div className="text-2xl font-bold text-accent mb-1">8.5/10</div>
                  <div className="text-[11px] font-bold uppercase text-slate-400">User Satisfaction</div>
                </div>
              </div>
              <p className="text-justify text-[15px]">
                A large majority of students remained active on the platform. About 75% of the participants contributed at least once every month. Coding performance improved by about 30%, which is a meaningful gain for a six-month project.
              </p>
            </section>
          </div>
        </Page>

        {/* Page 5 */}
        <Page pageNumber={5} totalPages={totalPages}>
          <div className="space-y-12">
            <section id="discussion">
              <h2 className="text-lg font-bold mb-4">8. Discussion</h2>
              <p className="text-justify text-[15px]">
                The findings suggest that students respond well when open-source learning is made practical, guided, and connected to their own environment. One of the strongest aspects of Poornima Nexus is relevance. Students were not just working on abstract repositories; they were contributing to systems that could actually be used in their college. This sense of purpose made the work feel more meaningful.
              </p>
            </section>

            <section id="conclusion">
              <h2 className="text-lg font-bold mb-4">9. Conclusion</h2>
              <p className="text-justify text-[15px]">
                Poornima Nexus shows that open-source education can be made more effective when it is organized around real needs, supportive documentation, and active community engagement. The study demonstrates that students benefit most when open-source is not treated as an external or distant activity, but as part of their own academic ecosystem. Poornima Nexus creates that bridge.
              </p>
            </section>

            <section id="future">
              <h2 className="text-lg font-bold mb-4">10. Future Scope</h2>
              <p className="mb-4 text-justify text-[15px]">
                The platform can be improved further in several ways. Future versions may include more advanced projects in backend development, mobile applications, artificial intelligence, and cloud systems.
              </p>
            </section>

            <section id="acknowledgments" className="pt-8 border-t border-slate-200">
              <h2 className="text-sm font-bold uppercase tracking-widest mb-4">Acknowledgments</h2>
              <p className="text-[13px] text-slate-600 text-justify">
                We thank Dr. K.D. Gupta for guidance throughout this project, the Department of Advance Computing for institutional support, and all student participants.
              </p>
            </section>

            <section id="references" className="pt-8">
              <h2 className="text-sm font-bold uppercase tracking-widest mb-6">References</h2>
              <div className="space-y-4 text-[12px] text-slate-600">
                <p>• Smith et al., “Improving Student Coding Skills through Open-Source Contributions,” IEEE, 2022.</p>
                <p>• Johnson and Lee, “The Impact of Open-Source Projects on Student Motivation and Learning Outcomes,” Springer, 2021.</p>
                <p>• Brown et al., “Barriers to Entry in Open-Source Communities,” Elsevier, 2021.</p>
                <p>• Thompson, “A Comparative Analysis of Community Engagement Strategies in Open Source,” ACM, 2022.</p>
              </div>
            </section>
          </div>
        </Page>
      </div>
    </DocumentViewer>
  );
}
