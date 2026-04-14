import React from 'react';
import DocumentViewer, { Page } from '../components/DocumentViewer';
import { PROJECT_DETAILS, TEAM_MEMBERS } from '../constants/content';

export default function LiteratureReview() {
  const toc = [
    { id: 'header', label: 'Title & Team' },
    { id: 'paper1', label: 'Paper 1: Smith et al.' },
    { id: 'paper2', label: 'Paper 2: Johnson & Lee' },
    { id: 'paper3', label: 'Paper 3: Brown et al.' },
    { id: 'paper4', label: 'Paper 4: Thompson' },
    { id: 'paper5', label: 'Paper 5: Garcia' },
    { id: 'paper6', label: 'Paper 6: Patel et al.' },
    { id: 'paper7', label: 'Paper 7: Kim' },
    { id: 'paper8', label: 'Paper 8: Davis & Wilson' },
    { id: 'paper9', label: 'Paper 9: Rodriguez et al.' },
    { id: 'paper10', label: 'Paper 10: Lee & Chen' },
    { id: 'summary', label: 'Summary Table' },
  ];

  const totalPages = 7;

  const PaperCard = ({ number, title, author, journal, year, contribution, justification, approach, data, ideas, advantages }: any) => (
    <div id={`paper${number}`} className="mb-12 p-8 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4 mb-6">
        <span className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
          #{number}
        </span>
        <h3 className="text-xl font-bold text-slate-900 leading-tight">{title}</h3>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mb-8 py-4 border-y border-slate-50">
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Author</p>
          <p className="text-sm font-bold text-slate-700">{author}</p>
        </div>
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Journal</p>
          <p className="text-sm font-bold text-slate-700">{journal}</p>
        </div>
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Year</p>
          <p className="text-sm font-bold text-slate-700">{year}</p>
        </div>
      </div>

      <div className="space-y-6">
        <section>
          <h4 className="text-[11px] font-bold text-accent uppercase tracking-wider mb-2">Key Contribution</h4>
          <p className="text-[13px] text-slate-600 leading-relaxed text-justify">{contribution}</p>
        </section>
        <section>
          <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-2">Justification of the Problem</h4>
          <p className="text-[13px] text-slate-600 leading-relaxed text-justify">{justification}</p>
        </section>
        <section>
          <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-2">Solution Approach</h4>
          <p className="text-[13px] text-slate-600 leading-relaxed text-justify">{approach}</p>
        </section>
        <section>
          <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-2">New Ideas & Open Problems</h4>
          <p className="text-[13px] text-slate-600 leading-relaxed text-justify">{ideas}</p>
        </section>
        <div className="grid grid-cols-2 gap-6 pt-4 border-t border-slate-50">
          <section>
            <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-2">Data Collected</h4>
            <p className="text-[12px] text-slate-500 leading-relaxed">{data}</p>
          </section>
          <section>
            <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-2">Advantages & Limitations</h4>
            <p className="text-[12px] text-slate-500 leading-relaxed">{advantages}</p>
          </section>
        </div>
      </div>
    </div>
  );

  return (
    <DocumentViewer title="Literature Review" toc={toc}>
      {/* Page 1: Header & Paper 1 */}
      <Page pageNumber={1} totalPages={totalPages}>
        <div className="space-y-12">
          <div id="header" className="text-center border-b border-slate-100 pb-10">
            <div className="space-y-1 mb-8">
              <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">{PROJECT_DETAILS.college}</h2>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">{PROJECT_DETAILS.department}</p>
              <p className="text-[9px] text-slate-400">Even Semester: 2025-26 • B.Tech-VIII Semester</p>
            </div>
            
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Student-wise - Literature Review Summary
            </h1>
            
            <div className="flex justify-center gap-8 mt-6">
              {TEAM_MEMBERS.map(m => (
                <div key={m.id} className="text-left">
                  <p className="text-[11px] font-bold text-slate-900">{m.name}</p>
                  <p className="text-[10px] text-slate-400">{m.id}</p>
                </div>
              ))}
            </div>
          </div>

          <PaperCard 
            number={1}
            title="Improving Student Coding Skills through Open-Source Contributions"
            author="Smith et al."
            journal="IEEE"
            year="2022"
            contribution="Demonstrates that active participation in open-source projects directly correlates with improved coding proficiency through exposure to real-world practices and complex problem-solving."
            justification="Traditional academic settings often fail to provide students with practical software development experience, creating a gap between theoretical knowledge and industry requirements."
            approach="Implemented a structured program where students contributed to established open-source projects over a semester. Engaged in code reviews, bug fixes, and feature development."
            ideas="Identifying optimal project difficulty levels for different skill stages; developing automated mentorship matching systems; measuring long-term career impact."
            data="Pre- and post-participation assessments from 120 undergraduate students across multiple institutions."
            advantages="Statistically significant improvement in coding skills (p < 0.05); requires dedicated mentorship resources."
          />
        </div>
      </Page>

      {/* Page 2: Papers 2 & 3 */}
      <Page pageNumber={2} totalPages={totalPages}>
        <PaperCard 
          number={2}
          title="The Impact of Open-Source Projects on Student Motivation and Learning Outcomes"
          author="Johnson and Lee"
          journal="Springer"
          year="2021"
          contribution="Establishes clear correlation between open-source project engagement and enhanced student motivation, with participants demonstrating higher levels of satisfaction."
          justification="Students often struggle with motivation in traditional programming courses where assignments feel disconnected from real-world applications."
          approach="Integrated open-source project contributions into curriculum as alternative to traditional assignments. Students selected projects aligned with their interests."
          ideas="Gamification strategies for sustained engagement; balancing academic assessment with authentic contribution; maintaining interest beyond novelty."
          data="Motivation surveys, learning outcome assessments, and qualitative interviews from 85 students over two academic years."
          advantages="Significant increase in intrinsic motivation and knowledge retention; challenge lies in aligning academic timelines."
        />
        <PaperCard 
          number={3}
          title="Barriers to Entry in Open-Source Communities"
          author="Brown et al."
          journal="Elsevier"
          year="2021"
          contribution="Identifies and categorizes major barriers preventing newcomers from successfully joining open-source communities, including technical complexity and documentation gaps."
          justification="Despite the benefits, many students abandon their first contribution attempts due to overwhelming complexity and lack of guidance."
          approach="Conducted extensive surveys and interviews with both successful and unsuccessful first-time contributors. Analyzed common failure points."
          ideas="Developing standardized onboarding frameworks; creating automated tools to identify beginner-friendly issues; establishing mentorship matching at scale."
          data="Survey data from 350 aspiring contributors and analysis of 1,200+ abandoned pull requests."
          advantages="Comprehensive analysis of barrier types and severity; requires significant community buy-in for solutions."
        />
      </Page>

      {/* Page 3: Papers 4 & 5 */}
      <Page pageNumber={3} totalPages={totalPages}>
        <PaperCard 
          number={4}
          title="A Comparative Analysis of Community Engagement Strategies in Open Source"
          author="Thompson"
          journal="ACM"
          year="2022"
          contribution="Evaluates effectiveness of various community engagement strategies, demonstrating that structured mentorship programs result in 30% increase in new contributor retention."
          justification="Open-source projects often struggle with contributor churn, where enthusiastic newcomers fail to become sustained community members."
          approach="Implemented and compared three engagement models: traditional support, peer mentorship, and structured mentorship with dedicated guides."
          ideas="Scaling mentorship programs for large projects; automating mentor-mentee matching based on skills; measuring long-term community health."
          data="Contribution data, retention metrics, and satisfaction surveys from 200+ contributors across 15 projects."
          advantages="Clear evidence of mentorship program effectiveness; requires significant time investment from experienced contributors."
        />
        <PaperCard 
          number={5}
          title="Evaluating Traditional Outreach Methods in Open-Source Communities"
          author="Garcia"
          journal="Open-Source Journal"
          year="2022"
          contribution="Critically analyzes traditional outreach methods and finds limited success in converting awareness into active participation (less than 5% conversion rate)."
          justification="Many projects invest significant resources in outreach without measuring effectiveness. Understanding which strategies drive participation is crucial."
          approach="Tracked multiple outreach campaigns across 20 open-source projects over 18 months. Measured awareness, interest, and contributions."
          ideas="Developing outreach strategies that emphasize hands-on workshops; creating interactive onboarding; leveraging peer networks for organic growth."
          data="Web analytics, social media engagement data, and contribution tracking data from a multi-stage participation funnel."
          advantages="Provides valuable data on outreach effectiveness; findings may be context-dependent and vary across project types."
        />
      </Page>

      {/* Page 4: Papers 6 & 7 */}
      <Page pageNumber={4} totalPages={totalPages}>
        <PaperCard 
          number={6}
          title="Hands-on Workshops for Skill Development in Open Source"
          author="Patel et al."
          journal="Educational Technology Society"
          year="2023"
          contribution="Demonstrates that hands-on workshops focusing on practical contribution workflows are significantly more effective than lecture-based training (85% success rate)."
          justification="Knowledge of open-source workflows and tools represents a significant barrier for newcomers. Traditional resources are often too theoretical."
          approach="Designed and delivered intensive 4-hour workshops covering essential skills: navigating GitHub, understanding project structure, and code reviews."
          ideas="Optimizing workshop format for remote delivery; creating self-paced interactive alternatives; developing content for advanced contributors."
          data="Pre- and post-workshop skill assessments and contribution tracking for 6 months from 150 attendees across 8 universities."
          advantages="High conversion rate from training to actual contribution; labor-intensive to scale and requires skilled instructors."
        />
        <PaperCard 
          number={7}
          title="Online Training Modules for Open-Source Contributors"
          author="Kim"
          journal="Journal of Open-Source Software"
          year="2021"
          contribution="Develops and evaluates self-paced online training modules covering open-source contribution fundamentals. Advocates for a blended learning approach."
          justification="In-person workshops have limited reach. Scalable online alternatives are needed to democratize access to open-source education."
          approach="Created comprehensive online learning platform with video tutorials, interactive exercises, and automated assessments."
          ideas="Adaptive learning paths based on skill levels; integrating AI-powered coding assistants; measuring effectiveness of different content formats."
          data="Learning analytics from 500+ users including completion rates, time spent per module, and subsequent contribution activity."
          advantages="Highly scalable and accessible; however, completion rates are lower than in-person workshops (45% vs 85%)."
        />
      </Page>

      {/* Page 5: Papers 8 & 9 */}
      <Page pageNumber={5} totalPages={totalPages}>
        <PaperCard 
          number={8}
          title="Long-Term Impact of Open-Source Engagement on Career Development"
          author="Davis and Wilson"
          journal="Journal of Computing"
          year="2022"
          contribution="Presents longitudinal study tracking career outcomes. Finds significant advantages in job placement rates (25% higher) and starting salaries (15% premium)."
          justification="While anecdotal evidence suggests benefits, rigorous longitudinal data demonstrating long-term impact has been lacking."
          approach="Tracked career trajectories of 300 graduates over 5 years post-graduation, comparing contributors to a control group."
          ideas="Understanding which aspects drive career benefits (technical skills vs networking vs portfolio); identifying optimal timing and intensity."
          data="Career outcome surveys, LinkedIn profile analysis, salary data, and employer interviews."
          advantages="Provides valuable long-term outcome data; self-selection bias may influence results."
        />
        <PaperCard 
          number={9}
          title="Diversity and Inclusion in Open-Source Communities"
          author="Rodriguez et al."
          journal="SSRN"
          year="2020"
          contribution="Examines diversity challenges and demonstrates that projects with explicit inclusion initiatives attract 40% more diverse contributors."
          justification="Open-source communities have historically struggled with diversity. Lack of diversity limits innovation and perpetuates biases."
          approach="Analyzed diversity metrics across 100 open-source projects, comparing those with and without explicit inclusion policies."
          ideas="Measuring inclusion beyond simple demographic metrics; addressing systemic barriers in technical education; creating accountability mechanisms."
          data="Contributor demographics, contribution patterns, and survey responses from 800+ contributors."
          advantages="Provides evidence-based recommendations for improving inclusion; implementing cultural change remains challenging."
        />
      </Page>

      {/* Page 6: Paper 10 & Summary Table Intro */}
      <Page pageNumber={6} totalPages={totalPages}>
        <PaperCard 
          number={10}
          title="Sustainability of Open-Source Projects: A Case Study"
          author="Lee and Chen"
          journal="Software Engineering Journal"
          year="2020"
          contribution="Analyzes factors contributing to long-term sustainability, identifying governance structure and funding models as critical success factors."
          justification="Many open-source projects fail or become abandoned despite initial enthusiasm, leaving users without support."
          approach="Conducted in-depth case studies of 30 open-source projects with varying longevity (3-15 years). Analyzed governance documents."
          ideas="Developing predictive models for project sustainability; creating support frameworks for lifecycle stages; addressing maintainer burnout."
          data="Project lifetime data, contribution graphs, funding records, and qualitative interviews with 45 project leaders."
          advantages="Rich qualitative insights into sustainability challenges; findings may not generalize across all project types."
        />
        
        <div id="summary" className="mt-12">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Literature Review Summary Table</h3>
          <p className="text-sm text-slate-500 italic mb-8">The following table provides a comparative overview of the key research papers analyzed in this literature review.</p>
        </div>
      </Page>

      {/* Page 7: Summary Table */}
      <Page pageNumber={7} totalPages={totalPages}>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[11px]">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-3 border border-slate-700 text-left">S.No.</th>
                <th className="p-3 border border-slate-700 text-left">Paper Title</th>
                <th className="p-3 border border-slate-700 text-left">Authors -- Year</th>
                <th className="p-3 border border-slate-700 text-left">Approach / Method</th>
                <th className="p-3 border border-slate-700 text-left">Results & Limitations</th>
              </tr>
            </thead>
            <tbody>
              {[
                { s: 1, t: 'Improving Student Coding Skills...', a: 'Smith et al. (2022)', m: 'Structured program with mentorship', r: 'Significant skill improvement (p < 0.05)' },
                { s: 2, t: 'The Impact of OSS on Motivation...', a: 'Johnson & Lee (2021)', m: 'Curriculum integration', r: 'Increased intrinsic motivation & retention' },
                { s: 3, t: 'Barriers to Entry in OSS...', a: 'Brown et al. (2021)', m: 'Surveys & PR analysis', r: 'Comprehensive barrier analysis' },
                { s: 4, t: 'Comparative Analysis of Engagement...', a: 'Thompson (2022)', m: 'Comparison of 3 models', r: '30% retention increase with mentorship' },
                { s: 5, t: 'Evaluating Traditional Outreach...', a: 'Garcia (2022)', m: 'Multi-project campaign tracking', r: '<5% conversion rate; context-dependent' },
                { s: 6, t: 'Hands-on Workshops for Skill...', a: 'Patel et al. (2023)', m: '4-hour intensive workshops', r: '85% contribution rate within one week' },
                { s: 7, t: 'Online Training Modules...', a: 'Kim (2021)', m: 'Self-paced online platform', r: 'Highly scalable; 45% completion rate' },
                { s: 8, t: 'Long-Term Impact on Career...', a: 'Davis & Wilson (2022)', m: '5-year longitudinal study', r: '25% higher placement, 15% salary premium' }
              ].map((row) => (
                <tr key={row.s} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3 border border-slate-100 font-bold">{row.s}</td>
                  <td className="p-3 border border-slate-100 font-medium text-slate-900">{row.t}</td>
                  <td className="p-3 border border-slate-100 text-slate-500">{row.a}</td>
                  <td className="p-3 border border-slate-100 text-slate-600">{row.m}</td>
                  <td className="p-3 border border-slate-100 text-slate-600">{row.r}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Page>
    </DocumentViewer>
  );
}
