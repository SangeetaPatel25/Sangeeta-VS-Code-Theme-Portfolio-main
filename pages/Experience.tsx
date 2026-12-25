import { NextPage } from "next";
import { Scrollbars } from "react-custom-scrollbars-2";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import Image from "next/legacy/image";
import { useMediaQuery } from "react-responsive";
import Head from "next/head";

const timelineStyles = {
  contentStyle: {
    background: "linear-gradient(to right, #4A00E0, #8E2DE2)",
    color: "#fff",
  },
  contentArrowStyle: {
    borderRight: "7px solid  #4A00E0",
  },
  iconStyle: { background: "#ffffff", color: "#fff" },
};

const experiences = [
  {
    date: "Oct 2025 - Present",
    role: "Fullstack Developer",
    company: "Thalia Technologies, Mumbai, India",
    imageSrc: "/thalia.jpg",
    imageAlt: "Thalia Technologies",
    points: [
      "Built and optimized CSV/Excel import workflows with pre-submit validation using Laravel, Livewire, PHP, and MySQL, reducing failed imports and rework.",
      "Developed responsive UI components using Blade, Livewire, JavaScript, HTML, and CSS to streamline uploads and reduce data-entry errors.",
      "Implemented backend validation rules, uniqueness checks, and structured error reporting to maintain data integrity at scale.",
      "Delivered admin dashboards to track validation issues and import success trends, improving data-quality visibility.",
      "Collaborated with product and backend teams to improve performance and reliability across end-to-end workflows.",
    ],
  },
  {
    date: "Feb 2024 - Sept 2025",
    role: "Software Engineer",
    company: "Homeville Group, Mumbai, India",
    imageSrc: "/homeville.jpg",
    imageAlt: "Homeville Group",
    points: [
      "Promoted from Intern to Associate Software Engineer to Software Engineer based on consistent delivery and ownership.",
      "Built and scaled Laravel/PHP backend modules and REST APIs supporting high-volume financial workflows.",
      "Optimized database schemas and complex MySQL queries to improve response times and reporting accuracy.",
      "Implemented background jobs, CRON automation, and third-party API integrations to improve system reliability.",
    ],
  },
];

const TimelineContent = ({ className }: { className: string }) => (
  <div className={className}>
    <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
      <span className="block lg:text-5xl  font-bold leading-tight text-3xl text-white">
        Work
      </span>
      <span className="block pt-3 text-indigo-500 text-2xl">
        Industry Experience
      </span>
    </h2>
    <div className="pt-3 w-full timeline">
      <VerticalTimeline>
        {experiences.map((experience) => (
          <VerticalTimelineElement
            key={`${experience.role}-${experience.date}`}
            className="vertical-timeline-element--work"
            contentStyle={timelineStyles.contentStyle}
            contentArrowStyle={timelineStyles.contentArrowStyle}
            date={experience.date}
            iconStyle={timelineStyles.iconStyle}
            icon={
              <div className="h-full w-full flex items-center justify-center rounded-full bg-white p-1">
                <Image
                  src={experience.imageSrc}
                  width="38"
                  height="38"
                  objectFit="contain"
                  objectPosition="center"
                  alt={experience.imageAlt}
                />
              </div>
            }
          >
            <h3 className="vertical-timeline-element-title font-bold">
              {experience.role}
            </h3>
            <h4 className="vertical-timeline-element-subtitle">
              {experience.company}
            </h4>
            <div className="text-left">
              {experience.points.map((point) => (
                <p key={point}>- {point}</p>
              ))}
            </div>
          </VerticalTimelineElement>
        ))}
      </VerticalTimeline>
    </div>
  </div>
);

const MyWork: NextPage = () => {
  const isTabletOrMobile = useMediaQuery({ query: "(max-width: 943px)" });

  return (
    <Scrollbars
      autoHide
      autoHideTimeout={1000}
      autoHideDuration={200}
      universal={true}
    >
      <div>
        <Head>
          <title>Professional Experience</title>
          <meta name="description" content={`Professional Experience`} />
          <link rel="icon" href="/favicon.ico" />
          <meta property="og:title" content={"Professional Experience"} />
          <meta name="description" content={`Professional Experience`} />
          <link rel="canonical" href={"https://www.sangeetapatel.com"} />
          <meta property="og:locale" content="en_US" />
          <meta property="og:type" content="website" />
          <meta property="og:url" content={"https://www.sangeetapatel.com"} />
          <meta property="og:site_name" content="Sangeeta Patel" />
          <meta property="og:image" content="/mainthumbnail.PNG" />
          <meta property="og:image:width" content="1040" />
          <meta property="og:image:height" content="600" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="HandheldFriendly" content="True" />
          <meta name="MobileOptimized" content="320" />
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1.0"
          />
          <meta name="twitter:widgets:csp" content="on" />
        </Head>
        {!isTabletOrMobile ? (
          <TimelineContent className="p-3  pl-5 pb-60 text-center " />
        ) : (
          <TimelineContent className="pt-5 pb-60 text-center " />
        )}
      </div>
    </Scrollbars>
  );
};

export default MyWork;
