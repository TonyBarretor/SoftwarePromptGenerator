import React, { useState, useEffect } from 'react';
import { Copy, Download, RefreshCw, CheckCircle, Save, RotateCcw } from 'lucide-react';

const PromptGeneratorForm = () => {
  // Load saved data from localStorage on component mount
  const loadSavedData = () => {
    try {
      const saved = localStorage.getItem('promptGeneratorFormData');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error('Error loading saved data:', error);
    }
    return {
      // Project Overview
      softwareName: '',
      primaryPurpose: '',
      targetUsers: '',
      businessContext: '',
      
      // Functional Requirements
      coreFeatures: '',
      userWorkflows: '',
      dataManagement: '',
      integrationPoints: '',
      businessLogic: '',
      
      // Non-Functional Requirements
      performance: '',
      scalability: '',
      security: '',
      reliability: '',
      usability: '',
      maintainability: '',
      
      // Technical Constraints
      techStack: '',
      platform: '',
      budgetTimeline: '',
      compliance: '',
      
      // Additional Options
      developmentMethodology: 'Agile/Scrum',
      deploymentModel: 'Cloud',
      projectSize: 'Medium',
      priority: 'Balanced'
    };
  };

  const [formData, setFormData] = useState(loadSavedData);
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [copied, setCopied] = useState(false);
  const [autoSaved, setAutoSaved] = useState(false);

  // Auto-save to localStorage whenever formData changes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      try {
        localStorage.setItem('promptGeneratorFormData', JSON.stringify(formData));
        setAutoSaved(true);
        setTimeout(() => setAutoSaved(false), 2000);
      } catch (error) {
        console.error('Error saving data:', error);
      }
    }, 1000); // Save after 1 second of inactivity

    return () => clearTimeout(timeoutId);
  }, [formData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generatePrompt = () => {
    const prompt = `# Professional Software Development Prompt

## Context & Role Definition
You are an expert full-stack software engineer, solution architect, and technical project manager with 15+ years of experience across multiple domains. You excel at translating business requirements into robust, scalable, and maintainable software solutions.

## Project Overview
**Software Name:** ${formData.softwareName || '[To be defined]'}
**Primary Purpose:** ${formData.primaryPurpose || '[Specify what problem this software solves]'}
**Target Users:** ${formData.targetUsers || '[Define primary and secondary user personas]'}
**Business Context:** ${formData.businessContext || '[Explain why this software is needed and its business value]'}

## Detailed Requirements

### Functional Requirements
1. **Core Features:** ${formData.coreFeatures || '[List the essential features that define the software\'s primary value]'}
2. **User Workflows:** ${formData.userWorkflows || '[Describe key user journeys and interactions]'}
3. **Data Management:** ${formData.dataManagement || '[Specify what data needs to be stored, processed, and retrieved]'}
4. **Integration Points:** ${formData.integrationPoints || '[List external systems, APIs, or services to integrate with]'}
5. **Business Logic:** ${formData.businessLogic || '[Define complex rules, calculations, or decision-making processes]'}

### Non-Functional Requirements
- **Performance:** ${formData.performance || '[Specify response times, throughput, concurrent users]'}
- **Scalability:** ${formData.scalability || '[Define growth expectations and scaling requirements]'}
- **Security:** ${formData.security || '[Outline authentication, authorization, and data protection needs]'}
- **Reliability:** ${formData.reliability || '[Specify uptime requirements, error handling, disaster recovery]'}
- **Usability:** ${formData.usability || '[Define user experience standards and accessibility requirements]'}
- **Maintainability:** ${formData.maintainability || '[Code quality standards, documentation requirements]'}

### Technical Constraints
- **Technology Stack:** ${formData.techStack || '[Specify preferred languages, frameworks, databases]'}
- **Platform/Environment:** ${formData.platform || '[Web, mobile, desktop, cloud provider preferences]'}
- **Budget/Timeline:** ${formData.budgetTimeline || '[Development timeline and resource constraints]'}
- **Compliance:** ${formData.compliance || '[Industry standards, regulations, or certifications required]'}

## Development Approach

### Architecture & Design
1. **Analyze** the requirements and recommend an appropriate architecture pattern (${formData.projectSize === 'Small' ? 'monolithic, MVC' : formData.projectSize === 'Large' ? 'microservices, event-driven' : 'modular monolith, layered architecture'})
2. **Design** a scalable system architecture with clear separation of concerns
3. **Create** a database schema that supports current needs and future growth
4. **Plan** the API structure (REST, GraphQL, gRPC) with proper versioning strategy
5. **Consider** security architecture, including authentication, authorization, and data encryption

### Implementation Strategy
1. **Development Methodology:** ${formData.developmentMethodology} with iterative delivery
2. **Code Quality:** Follow SOLID principles, design patterns, and clean code practices
3. **Testing Strategy:** Implement comprehensive testing (unit, integration, e2e)
4. **Documentation:** Create technical documentation, API docs, and user guides
5. **Version Control:** Use Git with proper branching strategy (GitFlow, GitHub Flow)
6. **Deployment:** ${formData.deploymentModel} deployment with ${formData.priority === 'Speed' ? 'rapid deployment focus' : formData.priority === 'Quality' ? 'thorough testing and validation' : 'balanced approach to speed and quality'}

### Quality Assurance
- Implement automated testing at all levels
- Set up continuous integration/continuous deployment (CI/CD)
- Perform code reviews and static code analysis
- Conduct security audits and vulnerability assessments
- Plan performance testing and optimization

## Deliverable Structure

### Phase 1: Planning & Architecture (${formData.projectSize === 'Small' ? '1-2 weeks' : formData.projectSize === 'Large' ? '3-4 weeks' : '2-3 weeks'})
- [ ] Requirements analysis and validation
- [ ] System architecture design
- [ ] Database design and ERD
- [ ] API specification/documentation
- [ ] Technology stack selection
- [ ] Project timeline and milestones

### Phase 2: Core Development (${formData.projectSize === 'Small' ? '2-4 weeks' : formData.projectSize === 'Large' ? '8-12 weeks' : '4-8 weeks'})
- [ ] Development environment setup
- [ ] Core backend services implementation
- [ ] Database setup and migrations
- [ ] API development with proper error handling
- [ ] Authentication and authorization system
- [ ] Basic frontend/UI implementation

### Phase 3: Feature Implementation (${formData.projectSize === 'Small' ? '3-6 weeks' : formData.projectSize === 'Large' ? '12-20 weeks' : '6-12 weeks'})
- [ ] Implementation of all functional requirements
- [ ] Integration with external services
- [ ] Business logic implementation
- [ ] User interface completion
- [ ] Responsive design and accessibility
- [ ] Performance optimization

### Phase 4: Testing & Deployment (${formData.projectSize === 'Small' ? '1-2 weeks' : formData.projectSize === 'Large' ? '3-5 weeks' : '2-3 weeks'})
- [ ] Comprehensive testing suite
- [ ] Security testing and hardening
- [ ] Performance testing and optimization
- [ ] Production deployment setup
- [ ] Monitoring and logging implementation
- [ ] Documentation completion

## Specific Implementation Focus

### Priority Areas Based on Your Requirements:
${formData.priority === 'Speed' ? `
- **Rapid Prototyping:** Focus on MVP features first
- **Agile Development:** Short sprints with quick feedback loops
- **Minimal Viable Architecture:** Start simple, refactor as needed
- **Automated Deployment:** Streamlined CI/CD for fast iterations
` : formData.priority === 'Quality' ? `
- **Robust Architecture:** Comprehensive design before implementation
- **Extensive Testing:** Test-driven development approach
- **Code Reviews:** Mandatory peer reviews for all changes
- **Documentation:** Detailed technical and user documentation
` : `
- **Iterative Development:** Balance between speed and quality
- **Modular Design:** Build for maintainability and scalability
- **Continuous Integration:** Regular testing and integration
- **Strategic Technical Debt:** Conscious decisions about when to optimize
`}

### Security Implementation
- Implement secure authentication (JWT, OAuth, or session-based)
- Use proper input validation and sanitization
- Implement role-based access control (RBAC)
- Secure API endpoints with rate limiting
- Follow OWASP security guidelines
- Implement proper data encryption (at rest and in transit)

### Performance Considerations
- Optimize database queries and implement proper indexing
- Implement caching strategies where appropriate
- Optimize frontend assets (minification, compression, CDN)
- Consider lazy loading and pagination for large datasets
- Monitor and profile application performance

## Questions to Address Before Starting
1. What are the most critical features for the MVP?
2. Are there any existing systems or data that need to be migrated?
3. What are the expected user load and growth patterns?
4. Are there specific compliance requirements or industry standards?
5. What is the preferred deployment model?
6. Who will be maintaining and supporting the software post-launch?

## Success Criteria
Define clear, measurable criteria for project success:
- **Functional:** All specified features work as intended
- **Performance:** Meets specified performance benchmarks  
- **Quality:** Passes all testing phases with minimal bugs
- **Security:** Successfully passes security audit
- **Usability:** Achieves target user satisfaction scores
- **Maintainability:** Code quality meets established standards

---

**Project Configuration Summary:**
- **Size:** ${formData.projectSize} project
- **Methodology:** ${formData.developmentMethodology}
- **Deployment:** ${formData.deploymentModel}
- **Priority:** ${formData.priority} approach

Start development by first validating these requirements and creating a detailed technical specification. Focus on creating a robust, maintainable solution that can evolve with your business needs.`;

    setGeneratedPrompt(prompt);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const downloadPrompt = () => {
    const element = document.createElement('a');
    const file = new Blob([generatedPrompt], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${formData.softwareName || 'software'}_development_prompt.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const resetForm = () => {
    const defaultData = {
      softwareName: '',
      primaryPurpose: '',
      targetUsers: '',
      businessContext: '',
      coreFeatures: '',
      userWorkflows: '',
      dataManagement: '',
      integrationPoints: '',
      businessLogic: '',
      performance: '',
      scalability: '',
      security: '',
      reliability: '',
      usability: '',
      maintainability: '',
      techStack: '',
      platform: '',
      budgetTimeline: '',
      compliance: '',
      developmentMethodology: 'Agile/Scrum',
      deploymentModel: 'Cloud',
      projectSize: 'Medium',
      priority: 'Balanced'
    };
    setFormData(defaultData);
    localStorage.removeItem('promptGeneratorFormData');
    setGeneratedPrompt('');
  };

  const clearSavedData = () => {
    if (window.confirm('Are you sure you want to clear all saved data? This cannot be undone.')) {
      resetForm();
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Software Development Prompt Generator</h1>
          <p className="text-gray-600">Fill out this form to generate a customized, professional software development prompt</p>
          {autoSaved && (
            <div className="mt-2 text-sm text-green-600 flex items-center justify-center">
              <Save className="w-4 h-4 mr-1" />
              Auto-saved your progress
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h2 className="text-xl font-semibold text-blue-800 mb-4">Project Overview</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Software Name</label>
                  <input
                    type="text"
                    value={formData.softwareName}
                    onChange={(e) => handleInputChange('softwareName', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., TaskMaster Pro, E-commerce Platform"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Primary Purpose</label>
                  <textarea
                    value={formData.primaryPurpose}
                    onChange={(e) => handleInputChange('primaryPurpose', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows="3"
                    placeholder="What problem does this software solve?"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Target Users</label>
                  <textarea
                    value={formData.targetUsers}
                    onChange={(e) => handleInputChange('targetUsers', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows="2"
                    placeholder="Who will use this software? Demographics, roles, tech-savviness"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Business Context</label>
                  <textarea
                    value={formData.businessContext}
                    onChange={(e) => handleInputChange('businessContext', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows="3"
                    placeholder="Why is this software needed? Business value and context"
                  />
                </div>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h2 className="text-xl font-semibold text-green-800 mb-4">Functional Requirements</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Core Features</label>
                  <textarea
                    value={formData.coreFeatures}
                    onChange={(e) => handleInputChange('coreFeatures', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    rows="3"
                    placeholder="List essential features (user registration, dashboard, reporting, etc.)"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">User Workflows</label>
                  <textarea
                    value={formData.userWorkflows}
                    onChange={(e) => handleInputChange('userWorkflows', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    rows="3"
                    placeholder="Describe key user journeys and interactions"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Data Management</label>
                  <textarea
                    value={formData.dataManagement}
                    onChange={(e) => handleInputChange('dataManagement', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    rows="2"
                    placeholder="What data needs to be stored, processed, retrieved?"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Integration Points</label>
                  <textarea
                    value={formData.integrationPoints}
                    onChange={(e) => handleInputChange('integrationPoints', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    rows="2"
                    placeholder="External APIs, payment systems, third-party services"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Business Logic</label>
                  <textarea
                    value={formData.businessLogic}
                    onChange={(e) => handleInputChange('businessLogic', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    rows="2"
                    placeholder="Complex rules, calculations, decision-making processes"
                  />
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg">
              <h2 className="text-xl font-semibold text-purple-800 mb-4">Non-Functional Requirements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Performance</label>
                  <input
                    type="text"
                    value={formData.performance}
                    onChange={(e) => handleInputChange('performance', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Response times, throughput"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Scalability</label>
                  <input
                    type="text"
                    value={formData.scalability}
                    onChange={(e) => handleInputChange('scalability', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Expected growth, user load"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Security</label>
                  <input
                    type="text"
                    value={formData.security}
                    onChange={(e) => handleInputChange('security', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Authentication, authorization needs"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Reliability</label>
                  <input
                    type="text"
                    value={formData.reliability}
                    onChange={(e) => handleInputChange('reliability', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Uptime requirements"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Usability</label>
                  <input
                    type="text"
                    value={formData.usability}
                    onChange={(e) => handleInputChange('usability', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="UX standards, accessibility"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Maintainability</label>
                  <input
                    type="text"
                    value={formData.maintainability}
                    onChange={(e) => handleInputChange('maintainability', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Code quality standards"
                  />
                </div>
              </div>
            </div>

            <div className="bg-orange-50 p-4 rounded-lg">
              <h2 className="text-xl font-semibold text-orange-800 mb-4">Technical Constraints</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Technology Stack</label>
                  <textarea
                    value={formData.techStack}
                    onChange={(e) => handleInputChange('techStack', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    rows="2"
                    placeholder="Preferred languages, frameworks, databases (React, Node.js, PostgreSQL, etc.)"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Platform/Environment</label>
                  <textarea
                    value={formData.platform}
                    onChange={(e) => handleInputChange('platform', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    rows="2"
                    placeholder="Web, mobile, desktop, cloud provider (AWS, Azure, GCP)"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Budget/Timeline</label>
                  <textarea
                    value={formData.budgetTimeline}
                    onChange={(e) => handleInputChange('budgetTimeline', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    rows="2"
                    placeholder="Development timeline, resource constraints"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Compliance</label>
                  <textarea
                    value={formData.compliance}
                    onChange={(e) => handleInputChange('compliance', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    rows="2"
                    placeholder="GDPR, HIPAA, SOC2, PCI-DSS, industry standards"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Project Configuration</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Project Size</label>
                  <select
                    value={formData.projectSize}
                    onChange={(e) => handleInputChange('projectSize', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                  >
                    <option value="Small">Small (1-3 months)</option>
                    <option value="Medium">Medium (3-6 months)</option>
                    <option value="Large">Large (6+ months)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Development Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => handleInputChange('priority', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                  >
                    <option value="Speed">Speed (Fast delivery)</option>
                    <option value="Quality">Quality (Robust solution)</option>
                    <option value="Balanced">Balanced (Speed + Quality)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Methodology</label>
                  <select
                    value={formData.developmentMethodology}
                    onChange={(e) => handleInputChange('developmentMethodology', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                  >
                    <option value="Agile/Scrum">Agile/Scrum</option>
                    <option value="Kanban">Kanban</option>
                    <option value="Waterfall">Waterfall</option>
                    <option value="DevOps">DevOps</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Deployment Model</label>
                  <select
                    value={formData.deploymentModel}
                    onChange={(e) => handleInputChange('deploymentModel', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
                  >
                    <option value="Cloud">Cloud</option>
                    <option value="On-premise">On-premise</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Containerized">Containerized</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={generatePrompt}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center"
              >
                <RefreshCw className="w-5 h-5 mr-2" />
                Generate Prompt
              </button>
              
              <button
                onClick={resetForm}
                className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Reset Form
              </button>
              
              <button
                onClick={clearSavedData}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
                title="Clear all saved data"
              >
                Clear Data
              </button>
            </div>
          </div>

          {/* Generated Prompt Section */}
          <div className="lg:sticky lg:top-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Generated Prompt</h2>
                {generatedPrompt && (
                  <div className="flex space-x-2">
                    <button
                      onClick={copyToClipboard}
                      className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded transition duration-200 flex items-center"
                    >
                      {copied ? <CheckCircle className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                    
                    <button
                      onClick={downloadPrompt}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition duration-200 flex items-center"
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </button>
                  </div>
                )}
              </div>
              
              {generatedPrompt ? (
                <div className="bg-white p-4 rounded border max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono">
                    {generatedPrompt}
                  </pre>
                </div>
              ) : (
                <div className="bg-white p-8 rounded border text-center text-gray-500">
                  Fill out the form and click "Generate Prompt" to see your customized software development prompt here.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromptGeneratorForm;