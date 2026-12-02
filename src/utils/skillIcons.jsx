import { Sparkles } from 'lucide-react';
import {
  SiTailwindcss,
  SiExpress,
  SiSocketdotio,
  SiMongodb,
  SiMongoose,
  SiAppwrite,
  SiCloudinary,
  SiRedux,
  SiReacthookform,
  SiPostman,
  SiVercel,
  SiMysql,
  SiDocker,
  SiRedis,
  SiRender,
  SiPostgresql,
  SiPrisma,
} from 'react-icons/si';
import {
  FaJs,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaAws,
} from 'react-icons/fa';
import { TbApi } from 'react-icons/tb';

/**
 * Returns the themed brand icon element for a given technical skill name.
 */
export const getSkillIcon = (skillName) => {
  switch (skillName) {
    case 'JavaScript (ES6+)':
      return <FaJs className="text-yellow-400 text-lg shrink-0" />;
    case 'React.js':
      return <FaReact className="text-cyan-400 text-lg shrink-0" />;
    case 'Tailwind CSS':
      return <SiTailwindcss className="text-cyan-400 text-lg shrink-0" />;
    case 'HTML5':
      return <FaHtml5 className="text-orange-500 text-lg shrink-0" />;
    case 'CSS3':
      return <FaCss3Alt className="text-blue-500 text-lg shrink-0" />;
    case 'Node.js':
      return <FaNodeJs className="text-emerald-400 text-lg shrink-0" />;
    case 'Express.js':
      return <SiExpress className="text-slate-200 text-lg shrink-0" />;
    case 'WebSockets':
      return <SiSocketdotio className="text-white text-lg shrink-0" />;
    case 'RESTful APIs':
      return <TbApi className="text-sky-300 text-lg shrink-0" />;
    case 'MongoDB':
      return <SiMongodb className="text-emerald-400 text-lg shrink-0" />;
    case 'PostgreSQL':
      return <SiPostgresql className="text-sky-400 text-lg shrink-0" />;
    case 'Prisma':
      return <SiPrisma className="text-emerald-300 text-lg shrink-0" />;
    case 'Mongoose':
      return <SiMongoose className="text-rose-400 text-lg shrink-0" />;
    case 'Appwrite':
      return <SiAppwrite className="text-pink-400 text-lg shrink-0" />;
    case 'Cloudinary':
      return <SiCloudinary className="text-blue-400 text-lg shrink-0" />;
    case 'MySQL':
      return <SiMysql className="text-blue-500 text-lg shrink-0" />;
    case 'Redux Toolkit':
      return <SiRedux className="text-violet-400 text-lg shrink-0" />;
    case 'React Hook Form':
      return <SiReacthookform className="text-pink-400 text-lg shrink-0" />;
    case 'Git & GitHub':
      return <FaGitAlt className="text-orange-500 text-lg shrink-0" />;
    case 'Postman':
      return <SiPostman className="text-orange-400 text-lg shrink-0" />;
    case 'Vercel':
      return <SiVercel className="text-white text-lg shrink-0" />;
    case 'Render':
      return <SiRender className="text-cyan-300 text-lg shrink-0" />;
    case 'Docker':
      return <SiDocker className="text-sky-400 text-lg shrink-0" />;
    case 'AWS':
    case 'AWS EC2':
      return <FaAws className="text-amber-400 text-lg shrink-0" />;
    case 'Redis':
      return <SiRedis className="text-rose-500 text-lg shrink-0" />;
    case 'Gemini API Integration':
      return <Sparkles className="text-accent w-4 h-4 shrink-0" />;
    default:
      return <div className="w-2 h-2 rounded-full bg-accent shrink-0" />;
  }
};
