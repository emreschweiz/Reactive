import { useState } from "react";
import SectionHeader from "../../components/SectionHeader.jsx";
import Tabs from "./Tabs.jsx";
import ClassInfo from "./ClassInfo.jsx";

const classItems = [
  {
    key: "yoga",
    label: "Yoga",
    title: "Why are your Yoga?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium asperiores temporibus fuga quasi beatae? Quae!",
    schedule: [
      "Saturday-Sunday: 8:00am - 10:00am",
      "Monday-Tuesday: 10:00am - 12:00pm",
      "Wednesday-Friday: 3:00pm - 6:00pm",
    ],
    image: "/assets/images/yoga.jpg",
  },
  {
    key: "group",
    label: "Group",
    title: "Why are your Group?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas non similique unde, repellendus placeat quod.",
    schedule: [
      "Saturday-Sunday: 9:00am - 11:00am",
      "Monday-Tuesday: 1:00pm - 3:00pm",
      "Wednesday-Friday: 5:00pm - 7:00pm",
    ],
    image: "/assets/images/group.webp",
  },
  {
    key: "solo",
    label: "Solo",
    title: "Why are your Solo?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio facilis, impedit saepe deserunt quod natus.",
    schedule: [
      "Saturday-Sunday: 7:00am - 8:30am",
      "Monday-Tuesday: 11:00am - 1:00pm",
      "Wednesday-Friday: 2:00pm - 4:00pm",
    ],
    image: "/assets/images/solo.jpg",
  },
  {
    key: "stretching",
    label: "Stretching",
    title: "Why are your Stretching?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam laudantium ipsa magni accusamus ipsam.",
    schedule: [
      "Saturday-Sunday: 10:00am - 11:30am",
      "Monday-Tuesday: 2:00pm - 4:00pm",
      "Wednesday-Friday: 6:00pm - 8:00pm",
    ],
    image: "/assets/images/stret.webp",
  },
];

const headerText =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt iusto.";

export default function Classes() {
  const [activeKey, setActiveKey] = useState("yoga");
  const activeClass = classItems.find((item) => item.key === activeKey);

  return (
    <section id="classes" className="classes">
      <SectionHeader title="OUR CLASSES" description={headerText} />
      <div className="container">
        <Tabs
          items={classItems}
          activeKey={activeKey}
          onChange={setActiveKey}
        />
        <ClassInfo classData={activeClass} />
      </div>
    </section>
  );
}
