import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br />
          experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Industrial Data Analyst</h4>
                <h5>FANUC India Pvt. Ltd.</h5>
              </div>
              <h3>2019</h3>
            </div>
            <p>
              Analyzed industrial data — production, costs, workforce, and space
              — to recommend optimized robotics deployment strategies. Applied
              predictive analysis and feature evaluation to suggest suitable
              robot configurations for manufacturing clients.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Subject Matter Expert</h4>
                <h5>Chegg India</h5>
              </div>
              <h3>2020</h3>
            </div>
            <p>
              Provided expert-level solutions and academic support in Advanced
              Mathematics. Solved complex algebraic and functional problems with
              high-quality, step-by-step guidance for students worldwide.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Research Assistant</h4>
                <h5>IIT Patna</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Conducted AI research during M.Tech in Artificial Intelligence
              (CGPA 9.05, Silver Medalist). Developed novel deep learning
              architectures for image denoising and fine-tuned large language
              models with PEFT and LoRA techniques.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer – AI</h4>
                <h5>Integral Development Corp.</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building production-grade fintech AI systems. Developed a Forex
              Tier Classification System (~95% accuracy) and an in-memory S3
              streaming pipeline reducing data download times from 24 hours to
              real-time. Integrated APIs via Model Context Protocol (MCP).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
