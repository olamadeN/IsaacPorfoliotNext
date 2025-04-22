"use client";
import styles from "./page.module.css";
import { useEffect, useState, useRef } from "react";
import Counter from "./(counter)/counter";
import Image from 'next/image'
import isaac from './img/isaacImg.png';
import { TbExchange } from "react-icons/tb";
import { GiLoincloth } from "react-icons/gi";
import { GrLineChart } from "react-icons/gr";
import { VscPinnedDirty } from "react-icons/vsc";
import { BsAsterisk } from "react-icons/bs";
import { HiMiniSquares2X2 } from "react-icons/hi2";
import { FaBehance } from "react-icons/fa";
import { HiDownload } from "react-icons/hi";
/* import { FaPersonDigging } from "react-icons/fa6"; */
import { PiMicroscopeBold } from "react-icons/pi";
import { RiListIndefinite } from "react-icons/ri";
import { LuRefreshCcwDot } from "react-icons/lu";
import { RiFlightTakeoffLine } from "react-icons/ri";
import ScrambleText from "./(scrambler)/scrambler";
import Carousel from "./(carousel)/carousel";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import ExpTimeline from "./(experience)/exp";


export default function Home() {
  const text = " BUILDING WEBSITES THAT NOT ONLY LOOK GREAT BUT ALSO DELIVER MEASURABLE RESULTS.".split(" ");
  const [visibleWords, setVisibleWords] = useState(new Set());
  const wordRefs = useRef([]);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  
  useEffect(() => {
    const observerOptions = { root: null, rootMargin: "0px", threshold: 0.5 };

    const observer = new IntersectionObserver((entries) => {
      setVisibleWords((prevVisibleWords) => {
        const updatedVisibleWords = new Set(prevVisibleWords);
        
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            updatedVisibleWords.add(index);
          } else {
            updatedVisibleWords.delete(index); // Remove when scrolling back up
          }
        });

        return updatedVisibleWords;
      });
    }, observerOptions);

    wordRefs.current.forEach((word) => {
      if (word) observer.observe(word);
    });

    return () => {
      wordRefs.current.forEach((word) => {
        if (word) observer.unobserve(word);
      });
    };
  }, []);

  return (
    <div>
      <header className={styles.container}>
        <p className={styles.logo}>Isaac Kayode</p>

        <motion.h1 
          className={styles.h1}
          initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }} // Start fully hidden
          whileInView={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }} // Gradually reveal left to right
          transition={{ duration: 2, ease: "easeInOut" }} // Slow smooth transition
          viewport={{ once: true }}
        >
          <span>Intuitive digital design</span>
          <span>that drive business growth</span>
        </motion.h1>
        <h2 
          className={styles.h2}
        >
          We design websites and apps that shape the future of your business.
        </h2>
        <br/>
        <div className={styles.button}> I design solutions that drive business growth</div>
      </header>
      <main>
        <motion.div 
          className={styles.carouselMainContainer}
          initial={{ x: "100%", opacity: 0 }} 
          whileInView={{ x: 0, opacity: 1 }}
          transition={{type: "easeOut", stiffness: 100, damping: 15, duration: 1.2 }}
          viewport={{ once: true }}
        >
          <Carousel />
        </motion.div>
        <motion.div 
          className={`${styles.container} ${styles.containerPack}`}
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h3 className={styles.subHeading}>Benefits</h3>
          <div className={styles.benefitsPack}>
            <div className={styles.benefitsCard}>              
              <TbExchange className={styles.benefitIcon}/>
              <p className={styles.benefitCardTitle}>Fast turnaround</p>
              <p className={styles.benefitCardBody}>We focus on one client at a time, delivering exceptional results fast, without compromising on quality.</p>             
            </div>
            <div className={styles.benefitsCard}>   
              <GiLoincloth className={styles.benefitIcon}/>           
              <p className={styles.benefitCardTitle}>Tailored Design</p>
              <p className={styles.benefitCardBody}>We emphasise delivering unique designs, ensuring your brand stands out with a distinct visual identity.</p>             
            </div>
            <div className={styles.benefitsCard}>              
              <GrLineChart className={styles.benefitIcon}/>
              <p className={styles.benefitCardTitle}>Scalable Solution</p>
              <p className={styles.benefitCardBody}>We can integrate new features, revamp content and adapt your project to follow the latest trends.</p>             
            </div>
            <div className={styles.benefitsCard}>              
              <VscPinnedDirty className={styles.benefitIcon}/>
              <p className={styles.benefitCardTitle}>Fixed price</p>
              <p className={styles.benefitCardBody}>Access a range of web services at a fixed price, making it easier to budget and control expenses.</p>             
            </div>
          </div>
        </motion.div>

        <div className={styles.container}>
          <div className={styles.StatSubHeading}>
            {text.map((word, index) => (
              <span
                key={index}
                ref={(el) => (wordRefs.current[index] = el)}
                className={`${styles.word} ${visibleWords.has(index) ? styles.active : ""}`}
              >
                {word}{" "} 
              </span>
            ))}  
          </div>
          <div className={styles.StatGrid}>
            <div className={styles.Statpack}>
              <p className={styles.StatpackDigit}> <Counter from={0} to={50} duration={5} />+</p>
              <p className={styles.Statpacktopic}>Projects Delivered</p>
            </div>

            <div className={styles.Statpack}>
              <p className={styles.StatpackDigit}> <Counter from={0} to={94} duration={5} />%</p>
              <p className={styles.Statpacktopic}>Conversion rate improvement</p>
            </div>
            
            <div className={styles.Statpack}>
              <p className={styles.StatpackDigit}> <Counter from={0o0} to={6} duration={5} />+</p>
              <p className={styles.Statpacktopic}>Years of Experience</p>
            </div>
          </div>
        </div> 

        <div className={styles.container}>
          <div className={styles.competencies}>
            <div className={styles.competenciesLeft}>
              <ScrambleText text="User Interface" duration={2} />
              <ScrambleText text="User Experience" duration={2} />
              <ScrambleText text="Interaction Design" duration={2} />
              <ScrambleText text="Website Migration" duration={2} />
              <ScrambleText text="Responsive Design" duration={2} />              
              <ScrambleText text="Component Libraries" duration={2} />
              <ScrambleText text="Desktop & Mobile Apps" duration={2} />
              <ScrambleText text="Branding & Identity Design" duration={2} />
            </div>
            <div className={styles.competenciesRight}>
              <div className={styles.competenciesRightTitle}>
                <span>Fields</span>
                <span ><BsAsterisk className={styles.competenciesIcon}/></span>
              </div>
              <div className={styles.competenciesRightItems}>
                <p>AI</p>
                <p>SaaS</p>
                <p>Fintech</p>
                <p>E-Commerce</p>
                <p>ESports</p>
                <p>Automotive</p>
                <p>Fashion</p>
                <p>Real Estate</p>
              </div>
            </div>
            
          </div>          
        </div>

        <motion.div 
          className={`${styles.container} ${styles.containerPack}`}
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h3 className={styles.subHeading}>Process</h3>
          <div className={styles.approachContainer}>
            <div className={styles.approachPack}>
              <PiMicroscopeBold className={styles.approachPackIcon} />
              <p className={styles.approachPackTitle}>Discover</p>
              <p className={styles.approachPackBody}>Every great design starts with understanding. I dive deep into your goals, challenges, and target audience to uncover the core of your business needs.</p>
            </div>
            <div className={styles.approachPack}>
              <RiListIndefinite className={styles.approachPackIcon} />
              <p className={styles.approachPackTitle}>Define</p>
              <p className={styles.approachPackBody}>Every great design starts with understanding. I dive deep into your goals, challenges, and target audience to uncover the core of your business needs.</p>
            </div>
            <div className={styles.approachPack}>
              <HiMiniSquares2X2 className={styles.approachPackIcon}/>
              <p className={styles.approachPackTitle}>Design</p>
              <p className={styles.approachPackBody}>Every great design starts with understanding. I dive deep into your goals, challenges, and target audience to uncover the core of your business needs.</p>
            </div>
            <div className={styles.approachPack}>
            <LuRefreshCcwDot className={styles.approachPackIcon}/>
              <p className={styles.approachPackTitle}>Refine</p>
              <p className={styles.approachPackBody}>Every great design starts with understanding. I dive deep into your goals, challenges, and target audience to uncover the core of your business needs.</p>
            </div>
            <div className={`${styles.approachPack} ${styles.gridDouble}`}>
              <RiFlightTakeoffLine className={styles.approachPackIcon}/>
              <p className={styles.approachPackTitle}>Deliver and Optimize</p>
              <p className={styles.approachPackBody}>Every great design starts with understanding. I dive deep into your goals, challenges, and target audience to uncover the core of your business needs. Thorough research, data analysis, and stakeholder collaboration ensures that the design aligns with your growth objectives.</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className={`${styles.container} ${styles.containerPack}`}
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h3 className={styles.subHeading}>The founder</h3>
          <div className={styles.founderContainer}>
            <div>
              <p>With a First Class Bachelor of Technology, honours in Computer Science, I have spent over six years mastering the art of design.</p>
              <p>Three years ago, I discovered that one of design&apos;s key impact area lies in driving business growth and enabling startups to thrive.</p>
              <p>Since then, I have focused on leveraging design as a strategic tool to create meaningful business growth and outcomes. Currently, I serve as the Lead Product Designer at the Government House, Abia State, Nigeria, where I continue to innovate, solve problems, enhance efficiency and inspire through design.</p>
              <div className={styles.btnPack}>
                <span className={styles.button}><HiDownload /> Download CV</span>
                <span className={styles.button}>Behance <FaBehance /></span>
              </div>
            </div>
            <Image className={styles.founderImage} alt="founder Image" src={isaac} width={400} height={500}  />
          </div>
          <motion.div 
            className={styles.founderEducationContainer}
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h3 className={styles.subHeading}>Education</h3>
            <div>
              <div className={styles.eduPack}>
                <div>
                  <p className={styles.eduDegree}>Bachelor of Technology, Computer Science.</p>
                  <p className={styles.eduInstitution}>Federal University of Technology, Akure.</p>
                </div>
                <div>
                  <p className={styles.eduArea}>Computing Essentials, Human Computer Interaction, System Analysis and Design, Software Engineering, SDLC and Operating Systems</p>
                </div>
                <div>
                  <p className={styles.eduDate}>2017 - 2024</p>
                </div>
              </div>
              
              <div className={styles.eduPack}>
                <div>
                  <p className={styles.eduDegree}>User Experience Design With Figma - Advanced Course</p>
                  <p className={styles.eduInstitution}>BringYourOwnLaptop.com </p>
                </div>
                <div>
                  <p className={styles.eduArea}>Auto-Layout, Advanced Workflows, Grids, Animation, Advanced Prototyping, Components and Variables, Advanced Typography and Imagery, Styles and Libraries, Design tokens, Accessibility.</p>
                </div>
                <div>
                  <p className={styles.eduDate}>2022</p>
                </div>
              </div>

              <div className={styles.eduPack}>
                <div>
                  <p className={styles.eduDegree}>UI/UX Essentials Course.</p>
                  <p className={styles.eduInstitution}>BringYourOwnLaptop.com</p>
                </div>
                <div>
                  <p className={styles.eduArea}>Wireframing, Type/Icons/Colours, Feedback & Commenting, Moodboard, Columns & Grids, Colours, Text & Fonts, Drawing, Images, Micro Interactions, Exporting, Sharing.</p>
                </div>
                <div>
                  <p className={styles.eduDate}>2021</p>
                </div>
              </div>              
            </div>
          </motion.div>          
        </motion.div>


            <br />
        <div className={styles.container}>
          <h3 className={styles.subHeading}>Work Experience</h3>
            <ExpTimeline />
        </div>
        
        <div className={styles.container}>
          <h3 className={styles.subHeading}>Partners</h3>
          <p className={styles.subHeading2}>We’re honored to partner with innovative brands and creatives that trust in our design expertise.</p>
          <div className={styles.partnersPack}>
            <div class={styles.tooltipContainer}>
              <Image src='/images/partner/1.png' width={50} height={50} alt="partner" />
              <span class={styles.tooltipText}>Government of Anambra</span>
            </div> 
            <div class={styles.tooltipContainer}>
               <Image src='/images/partner/2.png' width={50} height={50} alt="partner" />
              <span class={styles.tooltipText}>Federal University of Technology, Akure</span>
            </div>             
{/*             <div class={styles.tooltipContainer}>
              <Image src='/images/partner/3.png' width={120} height={50} alt="partner" />
              <span class={styles.tooltipText}>Tunda Secure</span>
            </div>      */}        
            <div class={styles.tooltipContainer}>
              <Image src='/images/partner/4.png' width={50} height={50} alt="partner" />
              <span class={styles.tooltipText}>Arise Contractors Group</span>
            </div> 
            <div class={styles.tooltipContainer}>
              <Image src='/images/partner/5.png' width={100} height={50} alt="partner" />
              <span class={styles.tooltipText}>Nester Verify</span>
            </div> 
{/*             <div class={styles.tooltipContainer}>
              <Image src='/images/partner/6.png'  width={50} height={50} alt="partner" />
              <span class={styles.tooltipText}>Wesley University</span>
            </div> 
            <div class={styles.tooltipContainer}>
              <Image src='/images/partner/7.png' width={50} height={50} alt="partner" />
              <span class={styles.tooltipText}>Wesley University</span>
            </div>  */}
            <div class={styles.tooltipContainer}>
              <Image src='/images/partner/8.png' width={50} height={50} alt="partner" />
              <span class={styles.tooltipText}>UsenVoice Tv</span>
            </div> 
            <div class={styles.tooltipContainer}>
              <Image src='/images/partner/9.png' width={70} height={50} alt="partner" />
              <span class={styles.tooltipText}>GMTDevs</span>
            </div> 
            
            
            
            
            
           
            
          </div>
        </div>
        

      </main>
    </div>
  );
}
