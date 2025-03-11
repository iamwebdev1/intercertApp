import { Component } from '@angular/core';
import { environment } from 'src/environment/environment';
@Component({
  selector: 'app-sub-classification',
  templateUrl: './sub-classification.component.html',
  styleUrls: ['./sub-classification.component.scss']
})
export class SubClassificationComponent {
  baseUrl = environment.baseUrl;

  data = [
    {
      heading: "Subclassification of Professional Training",
      sub_heading: "Six Sigma (Master Black Belt / Black Belt / Green Belt)",
      desc: "Six Sigma is a data-driven approach and methodology for eliminating defects in any process, from manufacturing to transactional and from product to service. The primary goal of Six Sigma is to improve the quality of output by identifying and removing the causes of defects and minimizing variability in manufacturing and business processes. It utilizes a set of quality management methods, primarily empirical, and statistical methods, and creates a special infrastructure of people within the organization who are experts in these methods."
    }
  ]

  level = [
    {
      title: "White Belt",
      desc: "Basic understanding of Six Sigma principles. Ideal for team members who need to support project improvements."
    },
    {
      title: "Yellow Belt",
      desc: "Intermediate level, suitable for professionals who participate as project team members and support project improvements."
    },
    {
      title: "Green Belt",
      desc: "Advanced level, for professionals who analyze and solve quality problems and are involved in Six Sigma, lean, or other quality improvement projects."
    },
    {
      title: "Black Belt",
      desc: "Expert level, for professionals who lead problem-solving projects and train and coach project teams."
    },
    {
      title: "Master Black Belt",
      desc: "Top-level, for professionals who focus on strategic implementation, train Black Belts and Green Belts, and are responsible for Six Sigma project results."
    }
  ]

  classification = [
    {
      title: "Information Security Risk Manager (ISRM)",
      desc: "The Information Security Risk Manager (ISRM) certification is designed for professionals tasked with overseeing and mitigating risks associated with information security in organizations. Certified ISRM professionals are skilled in identifying vulnerabilities, assessing risks, and implementing strategies to manage and minimize security threats effectively.",
      desc1: "ISRM certification validates expertise in developing risk management frameworks, conducting thorough risk assessments, and aligning security measures with business goals and regulatory requirements. By earning ISRM certification, professionals demonstrate their ability to protect critical information assets, enhance organizational resilience against cyber threats, and ensure compliance with industry standards."
    },
    {
      title: "Certified Cyber Security Analyst (CCSA)",
      desc: "The Certified Cyber Security Analyst (CCSA) certification is designed for professionals aiming to enhance their skills in identifying and responding to cyber security threats effectively. It equips individuals with the knowledge and practical abilities needed to assess vulnerabilities, conduct risk assessments, and implement appropriate measures to safeguard organizational assets against cyber attacks.",
      desc1: "CCSA holders are proficient in analyzing security incidents, conducting penetration testing, and implementing security best practices across networks, systems, and applications. This certification validates expertise in threat detection, incident response, and the implementation of cyber security strategies aligned with industry standards."
    },
    {
      title: "Certified Management System Specialist (CMSS)",
      desc: "The Certified Management System Specialist (CMSS) certification is designed for professionals seeking expertise in the implementation, maintenance, and auditing of management systems within organizations. CMSS-certified professionals are equipped with comprehensive knowledge and skills to support the development and optimization of management systems across various disciplines.",
      desc1: "CMSS certification validates proficiency in interpreting international standards, such as ISO 9001 (Quality Management), ISO 14001 (Environmental Management), ISO/IEC 27001:2022 (Information Security Management), and others. It demonstrates the ability to implement best practices, conduct audits, and ensure compliance with regulatory requirements to enhance organizational efficiency and effectiveness."
    },
    {
      title: "Certified Management System Consultant (CMSC)",
      desc: "The Certified Management System Consultant (CMSC) certification is designed for professionals specializing in advising organizations on the implementation and improvement of management systems. CMSC-certified consultants possess advanced knowledge and practical skills to assist businesses in achieving compliance with international standards and enhancing operational efficiency.",
      desc1: "CMSC certification validates expertise in conducting thorough assessments, developing customized management system frameworks, and guiding organizations through certification processes such as ISO 9001 (Quality Management), ISO 14001 (Environmental Management), and ISO/IEC 27001:2022 (Information Security Management). Consultants with CMSC certification play a crucial role in helping organizations streamline processes, manage risks, and achieve sustainable growth."
    },
    {
      title: "Certified Supplier Quality Auditor (CSQA)",
      desc: "The Certified Supplier Quality Auditor (CSQA) certification is made for professionals responsible for assessing and ensuring the quality and compliance of suppliers within organizations. CSQA-certified auditors possess specialized skills in evaluating supplier processes, conducting audits, and implementing quality assurance measures to uphold standards and improve supplier performance.",
      desc1: "CSQA certification validates expertise in supplier auditing methodologies, risk assessment, and corrective action implementation. By earning CSQA certification, professionals demonstrate their ability to enhance supply chain efficiency, mitigate risks, and maintain consistent product and service quality through effective supplier management practices."
    },
    {
      title: "Certified Quality Manager (CQM)",
      desc: "The Certified Quality Manager (CQM) certification is designed for professionals responsible for overseeing and ensuring quality management systems within organizations. CQM-certified managers possess advanced skills in quality planning, control, and improvement, essential for achieving operational excellence and meeting customer expectations.",
      desc1: "CQM certification validates expertise in implementing quality management principles, leading quality teams, and driving continual improvement initiatives. By earning CQM certification, professionals demonstrate their ability to optimize processes, enhance product and service quality, and align organizational goals with international standards such as ISO 9001."
    },
    {
      title: "Certified Software Quality Engineer (CSQE)",
      desc: "The Certified Software Quality Engineer (CSQE) certification is designed for professionals specializing in ensuring the quality and reliability of software products and systems. CSQE-certified engineers possess expertise in quality assurance principles, software testing methodologies, and process improvement techniques crucial for delivering high-quality software solutions.",
      desc1: "CSQE certification validates skills in planning and executing software quality activities, conducting rigorous testing, and implementing best practices to enhance software performance and user satisfaction. By earning CSQE certification, professionals demonstrate their ability to mitigate risks, improve development processes, and adhere to industry standards and regulatory requirements."
    },
    {
      title: "Certified EHS Professional (CEHSP)",
      desc: "The Certified EHS Professional (CEHSP) certification is made for professionals dedicated to ensuring workplace safety, health, and environmental sustainability. CEHSP-certified professionals possess comprehensive knowledge and skills in risk assessment, regulatory compliance, and implementing effective EHS (Environment, Health, and Safety) management systems.",
      desc1: "CEHSP certification validates expertise in developing and managing EHS programs, conducting audits, and promoting a culture of safety within organizations. By earning CEHSP certification, professionals demonstrate their commitment to safeguarding employees, minimizing environmental impact, and achieving compliance with relevant health and safety regulations."
    },
    {
      title: "Certified Ethical Trade Professional (CETP)",
      desc: "The Certified Ethical Trade Professional (CETP) certification is designed for professionals involved in promoting ethical practices and sustainability within supply chains. CETP-certified professionals possess expertise in ethical trade principles, supplier engagement, and compliance with labor standards and social responsibility.",
      desc1: "CETP certification validates skills in conducting ethical audits, implementing fair trade practices, and building transparent relationships with suppliers and stakeholders. By earning CETP certification, professionals demonstrate their commitment to promoting fair labor practices, improving supply chain transparency, and driving sustainable business practices."
    },
    {
      title: "Certified Compliance Manager (CCM)",
      desc: "The Certified Compliance Manager (CCM) certification is made for professionals responsible for overseeing and ensuring regulatory compliance within organizations. CCM-certified managers possess advanced skills in interpreting regulatory requirements, implementing compliance programs, and mitigating compliance risks.",
      desc1: "CCM certification validates expertise in developing compliance strategies, conducting audits, and building a culture of compliance across various industries. By earning CCM certification, professionals demonstrate their ability to navigate complex regulatory landscapes, protect organizational integrity, and uphold ethical standards."
    },
    {
      title: "Certified Industrial Safety Professional (CISP)",
      desc: "The Certified Industrial Safety Professional (CISP) certification is a globally recognized credential designed for professionals working in the field of industrial safety. It demonstrates a comprehensive understanding of safety regulations, risk management principles, and best practices in industrial environments.",
      desc1: "The CISP certification is typically offered by reputable organizations or associations specializing in occupational safety and health, such as the Board of Certified Safety Professionals (BCSP) or the National Safety Council (NSC)."
    },
    {
      title: "HACCP – Food Safety Management",
      desc: "Hazard Analysis and Critical Control Points (HACCP) is a systematic approach to food safety management that aims to prevent hazards from occurring rather than reacting to them after they have occurred. This internationally recognized certification is important for organizations involved in the food industry to ensure the safety and quality of their products.",
      desc1: ""
    }
  ]
}
