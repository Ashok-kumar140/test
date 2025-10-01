import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ChevronRight } from 'lucide-react';
import { staticDeeplink } from './utils/link-wrapper';

// FAQ data
const faqData = [
  {
    question: "Generally, at what age menopause starts in women?",
    url: "https://www.practo.com/consult/menopause-in-women-generally-at-what-age-menopause-starts-in-women-s-does-a-women-becomes-sexually-inactive-after/q?source=ios"
  },
  {
    question: "What are the best multivitamin for women aged 25 years with no side effects",
    url: "https://www.practo.com/consult/best-multivitamin-for-women-hi-br-what-are-the-best-multivitamin-for-women-aged-25-years-with-no-side-effects-br/q?source=ios"
  },
  {
    question: "Nowadays, the incidence of uterine cancer and breast cancer is increasing among women. What precautions should be taken, and which tests should be done?",
    url: "https://www.practo.com/consult/about-cancer-in-women-nowadays-the-incidence-of-uterine-cancer-and-breast-cancer-is-increasing-among-women-what/q?source=ios"
  },
  {
    question: "TSH level high reported in women. What is the reason? Any other test needed?",
    url: "https://www.practo.com/consult/tsh-level-high-in-women-tsh-level-high-reported-in-women-what-is-the-reason-any-other-test-needed/q?source=ios"
  },
  {
    question: "What will be a good calcium supplement for women aging 60+. Is it good to take supplements at this age?",
    url: "https://www.practo.com/consult/best-calcium-supplement-for-old-women-what-will-be-a-good-calcium-supplement-for-women-aging-60-is-it-good-to-take/q?source=ios"
  },
  {
    question: "Hello mam I'm suffering from Pcos and regarding the same I did ultrasound where that Pcos KS dygnosed. Mam i have a question that in anyway I would be able to get pregnancy",
    url: "https://www.practo.com/consult/suffering-from-pcos-hello-mam-br-i-m-suffering-from-pcos-and-regarding-the-same-i-did-ultrasound-where-that-pcos-ks/q?source=ios"
  },
  {
    question: "So my iron levels were low around 25 and I am taking this syrup Ferrous Ascorbate and Folic acid suspension IP. How many tablet spoons should I take it.",
    url: "https://www.practo.com/consult/i-want-to-know-about-iron-syrup-so-my-iron-levels-were-low-around-25-and-i-am-taking-this-syrup-ferrous-ascorbate-and/q?source=ios"
  }
];

// Demographic filter data
const demographicFilters = {
  adolescents: [
    { topic: "Period health", url: "https://www.practo.com/healthfeed/menstrual/search" },
    { topic: "Nutrition", url: "https://www.practo.com/healthfeed/nutrition/search" },
    { topic: "Mental Health", url: "https://www.practo.com/healthfeed/mental-health/search" }
  ],
  adults: [
    { topic: "Maternal health", url: "https://www.practo.com/healthfeed/maternal-health/search" },
    { topic: "Period health", url: "https://www.practo.com/healthfeed/menstrual/search" },
    { topic: "Sexual wellness", url: "https://www.practo.com/healthfeed/sexual-health-women/search" },
    { topic: "Post partum", url: "https://www.practo.com/healthfeed/post-partum/search" }
  ],
  seniors: [
    { topic: "Cancers - Breast, lung, cervical, colorectal", url: "https://www.practo.com/healthfeed/cancers---breast-cervical-colorectal-/search" },
    { topic: "Chronic diseases", url: "https://www.practo.com/healthfeed/chronic-diseases/search" },
    { topic: "Bone health", url: "https://www.practo.com/healthfeed/knee-and-spine-bone-health/search" }
  ]
};

function App() {
  const [activeDemo, setActiveDemo] = useState('adolescents');

  const handleExternalLink = (url: string) => {
    staticDeeplink(url);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <img 
            src="/Consumer logo.png" 
            alt="Practo Logo" 
            className="h-8"
          />
          <img 
            src="/Swasth Nari Sashakth Bharat _ logo.png" 
            alt="Swasth Nari Sashakth Bharat" 
            className="h-12"
          />
        </div>
      </header>

      {/* Hero Section 1 - Government Initiative */}
      <section className="bg-gray-50 py-4">
        <div className="max-w-6xl mx-auto px-4">
          <img 
            src="/1.png" 
            alt="Swasth Nari Sashakt Parivar Viksit Bharat 2047" 
            className="w-full h-auto"
          />
        </div>
      </section>

      {/* Carousel Section */}
      <section className="bg-gray-50 py-4">
        <div className="max-w-6xl mx-auto px-4">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex space-x-6 pb-4" style={{ width: 'max-content' }}>
              <div className="flex-shrink-0 w-80">
                <img 
                  src="/2.1.png" 
                  alt="Panel 1" 
                  className="w-full h-auto rounded-xl"
                />
              </div>
              <div className="flex-shrink-0 w-80">
                <img 
                  src="/2.2.png" 
                  alt="Panel 2" 
                  className="w-full h-auto rounded-xl"
                />
              </div>
              <div className="flex-shrink-0 w-80">
                <img 
                  src="/2.3.png" 
                  alt="Panel 3" 
                  className="w-full h-auto rounded-xl"
                />
              </div>
              <div className="flex-shrink-0 w-80">
                <img 
                  src="/2.4.png" 
                  alt="Panel 4" 
                  className="w-full h-auto rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expert Advice Section */}
      <section 
        className="bg-gray-50 py-4 cursor-pointer"
        onClick={() => handleExternalLink('https://www.practo.com/consult/new-question')}
      >
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Expert Advice at Your Fingertips
          </h2>
          
          {/* Ask Question Box */}
          <div className="rounded-2xl p-4 mb-6 hover:opacity-90 transition-opacity" style={{backgroundColor: '#28328C'}}>
            <div className="flex items-center justify-between flex-wrap sm:flex-nowrap gap-4">
              <span className="text-white text-lg font-medium">
                Ask a free question to our doctors
              </span>
              <div className="flex items-center bg-white rounded-lg px-4 py-2 flex-1 max-w-md sm:ml-8 min-w-0">
                <input 
                  type="text" 
                  placeholder="Type a question"
                  className="flex-1 outline-none text-gray-700 min-w-0"
                />
                <ChevronRight className="h-5 w-5 ml-2" style={{color: '#28328C'}} />
              </div>
            </div>
          </div>

          {/* FAQ and Filter Section */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Left Column - FAQ */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Top questions answered by our experts
              </h3>
              <div className="space-y-3">
                {faqData.map((faq, index) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-3 text-gray-700 cursor-pointer hover:text-blue-600 transition-colors"
                    onClick={() => handleExternalLink(faq.url)}
                  >
                    <ChevronRight className="h-4 w-4 mt-1 text-gray-400 flex-shrink-0" />
                    <p className="text-sm leading-relaxed">{faq.question}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Article Filters */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Filter articles by
              </h3>
              
              {/* Demographic Tabs */}
              <div className="space-y-4">
                <div 
                  className={`p-4 rounded-lg ${
                    activeDemo === 'adolescents' ? 'text-white' : 'bg-gray-200 text-gray-700'
                  }`}
                  style={activeDemo === 'adolescents' ? {backgroundColor: '#28328C'} : {}}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Adolescents (10-19)</span>
                    <div className="flex flex-wrap gap-2">
                      {demographicFilters.adolescents.map((item, index) => (
                        <span 
                          key={index} 
                          className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded cursor-pointer hover:bg-opacity-30 transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleExternalLink(item.url);
                          }}
                        >
                          {item.topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div 
                  className={`p-4 rounded-lg ${
                    activeDemo === 'adults' ? 'text-white' : 'bg-gray-200 text-gray-700'
                  }`}
                  style={activeDemo === 'adults' ? {backgroundColor: '#28328C'} : {}}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Adults (20-59)</span>
                    <div className="flex flex-wrap gap-2">
                      {demographicFilters.adults.slice(0, 3).map((item, index) => (
                        <span 
                          key={index} 
                          className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded cursor-pointer hover:bg-opacity-30 transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleExternalLink(item.url);
                          }}
                        >
                          {item.topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div 
                  className={`p-4 rounded-lg ${
                    activeDemo === 'seniors' ? 'text-white' : 'bg-gray-200 text-gray-700'
                  }`}
                  style={activeDemo === 'seniors' ? {backgroundColor: '#28328C'} : {}}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Seniors (60+)</span>
                    <div className="flex flex-wrap gap-2">
                      {demographicFilters.seniors.slice(0, 2).map((item, index) => (
                        <span 
                          key={index} 
                          className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded cursor-pointer hover:bg-opacity-30 transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleExternalLink(item.url);
                          }}
                        >
                          {item.topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialist Consultation Section */}
      <section className="bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Women's Happy Health Hours
            </h2>
            <span className="text-white px-4 py-2 rounded-full text-sm font-medium" style={{backgroundColor: '#28328C'}}>
              11am - 2pm
            </span>
          </div>
          
          <p className="text-gray-600 mb-8">
            Dedicated consultation hours with gynaecologists, paediatricians, and nutritionists for quick, 
            stress-free access to expert care.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div 
              onClick={() => handleExternalLink('https://pract.onelink.me/TNTP?af_web_dp=https%3A%2F%2Fwww.practo.com&af_xp=custom&pid=Swasth%20Nari&c=Website_Gynac&deep_link_value=practo%3A%2F%2Fconsumer%2Fconsult%2Fpayment%3Fproblem_area_id%3D16%26is_instant%3Dtrue%26utm_source%3Dswasthnari%26utm_medium%3Dwebsite%26utm_campaign%3Dgynac%26utm_expiry%3D7&af_dp=Practo%3A%2F%2F')}
              className="cursor-pointer group"
            >
              <img 
                src="/5.1.png" 
                alt="Gynecologist Consultation" 
                className="w-full h-auto rounded-2xl hover:scale-105 transition-transform duration-300 shadow-lg group-hover:shadow-xl"
              />
            </div>

            <div 
              onClick={() => handleExternalLink('https://pract.onelink.me/TNTP?af_xp=custom&pid=Swasth%20Nari&c=Website_Nutri&deep_link_value=practo%3A%2F%2Fconsumer%2Fconsult%2Fpayment%3Fproblem_area_id%3D18%26is_instant%3Dtrue%26utm_source%3Dswasthnari%26utm_medium%3Dnutri%26utm_campaign%3Dwebsite_nutri%26utm_expiry%3D7&af_dp=Practo%3A%2F%2F')}
              className="cursor-pointer group"
            >
              <img 
                src="/5.2.png" 
                alt="Nutritionist Consultation" 
                className="w-full h-auto rounded-2xl hover:scale-105 transition-transform duration-300 shadow-lg group-hover:shadow-xl"
              />
            </div>

            <div 
              onClick={() => handleExternalLink('https://pract.onelink.me/TNTP?af_web_dp=https%3A%2F%2Fwww.practo.com&af_xp=custom&pid=Swasth%20Nari&c=Website_Pedia&deep_link_value=practo%3A%2F%2Fconsumer%2Fconsult%2Fpayment%3Fproblem_area_id%3D17%26is_instant%3Dtrue%26utm_source%3Dswasthnari%26utm_medium%3Dwebsite%26utm_campaign%3Dpedia%26utm_expiry%3D7&af_dp=Practo%3A%2F%2F')}
              className="cursor-pointer group"
            >
              <img 
                src="/5.3.png" 
                alt="Pediatrician Consultation" 
                className="w-full h-auto rounded-2xl hover:scale-105 transition-transform duration-300 shadow-lg group-hover:shadow-xl"
              />
            </div>

            <div 
              onClick={() => handleExternalLink('https://pract.onelink.me/TNTP?af_xp=custom&pid=Swasth%20Nari&c=Website_Nutri&deep_link_value=practo%3A%2F%2Fconsumer%2Fconsult%2Fpayment%3Fproblem_area_id%3D18%26is_instant%3Dtrue%26utm_source%3Dswasthnari%26utm_medium%3Dnutri%26utm_campaign%3Dwebsite_nutri%26utm_expiry%3D7&af_dp=Practo%3A%2F%2F')}
              className="cursor-pointer group"
            >
              <img 
                src="/5.4.png" 
                alt="General Physician Consultation" 
                className="w-full h-auto rounded-2xl hover:scale-105 transition-transform duration-300 shadow-lg group-hover:shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Digital Health Companion Section */}
      <section 
        onClick={() => handleExternalLink('https://www.practo.com/consult')}
        className="bg-gray-50 py-8 cursor-pointer group"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="rounded-3xl overflow-hidden group-hover:shadow-2xl transition-shadow duration-300" style={{backgroundColor: '#28328C'}}>
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="p-8 lg:p-12">
                <h2 className="text-3xl font-bold text-white mb-6">
                  Your 24/7 Digital<br/>
                  Health Companion
                </h2>
                <p className="mb-8 leading-relaxed" style={{color: '#E8E9F3'}}>
                  From periods and pregnancy to nutrition and menopause, assuring 
                  instant and trusted care for every stage of a woman's life.
                </p>
                <button className="bg-white px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors font-medium" style={{color: '#28328C'}}>
                  Ask Now
                </button>
              </div>
              
              <div className="p-8 lg:p-12">
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-sm mx-auto">
                  {/* Mock phone interface */}
                  <div className="bg-gray-900 text-white p-3 flex justify-between items-center text-sm">
                    <span>12:09</span>
                    <span>🔋 77%</span>
                  </div>
                  
                  <div className="p-4 bg-gray-50 border-b">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">S</span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">Swasth Nari.Sashakt Parivar.</div>
                          <div className="text-xs text-green-600">Active</div>
                        </div>
                      </div>
                      <button className="text-blue-600 text-sm">History</button>
                    </div>
                  </div>
                  
                  <div className="p-4 space-y-4 h-64 overflow-y-auto">
                    <div className="rounded-lg p-3 max-w-xs" style={{backgroundColor: '#E8E9F3'}}>
                      <p className="text-sm text-gray-800">
                        Hey, ask me any women health-related question or concern you have.
                      </p>
                      <span className="text-xs text-gray-500">12:07 PM</span>
                    </div>
                    
                    <div className="bg-gray-200 rounded-lg p-3 max-w-xs ml-auto">
                      <p className="text-sm text-gray-800">
                        Who should I see to confirm menopause?
                      </p>
                      <span className="text-xs text-gray-500">12:08 PM</span>
                    </div>
                    
                    <div className="rounded-lg p-3 max-w-xs" style={{backgroundColor: '#E8E9F3'}}>
                      <p className="text-sm text-gray-800">
                        You can explore a list of gynecologists and book an appointment to get yourself checked for proper guidance.
                      </p>
                      
                      <div className="mt-3 bg-white rounded-lg p-3">
                        <div className="flex space-x-2 mb-2">
                          <div className="w-8 h-8 bg-blue-200 rounded-full"></div>
                          <div className="w-8 h-8 bg-green-200 rounded-full"></div>
                          <div className="w-8 h-8 bg-purple-200 rounded-full"></div>
                          <div className="w-8 h-8 bg-orange-200 rounded-full"></div>
                        </div>
                        <p className="text-xs font-medium text-gray-800">Top Gynecologist available near you</p>
                        <p className="text-xs text-gray-600">Available today for Clinic visit</p>
                        <button className="w-full text-white py-2 rounded-lg text-xs font-medium mt-2" style={{backgroundColor: '#28328C'}}>
                          See Doctors
                        </button>
                      </div>
                      
                      <span className="text-xs text-gray-500">12:08 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-white py-6 border-t">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              Ministry of Health and Family Welfare (MoHFW) | Ministry of Women and Child Development (MoWCD)
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;