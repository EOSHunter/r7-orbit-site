// The components an MDX article can use without importing them. Pass to the renderer:
//   const { Content } = await render(entry);  <Content components={articleComponents} />
import AgentCards from './AgentCards.astro';
import CardPlayground from './CardPlayground.astro';
import Callout from './Callout.astro';
import CodeBlock from './CodeBlock.astro';
import CompareCards from './CompareCards.astro';
import ContextMeter from './ContextMeter.astro';
import LessonPractice from './LessonPractice.astro';
import DesignPlayground from './DesignPlayground.astro';
import Divider from './Divider.astro';
import Figure from './Figure.astro';
import Flow from './Flow.astro';
import Heading from './Heading.astro';
import ImageRow from './ImageRow.astro';
import OrbitDiagram from './OrbitDiagram.astro';
import Paragraph from './Paragraph.astro';
import Post from './Post.astro';
import PromptBuilder from './PromptBuilder.astro';
import PromptCompare from './PromptCompare.astro';
import Prose from './Prose.astro';
import Pullquote from './Pullquote.astro';
import Quote from './Quote.astro';
import StatDial from './StatDial.astro';
import Subheading from './Subheading.astro';
import Toc from './Toc.astro';
import TokenStrip from './TokenStrip.astro';
import TwoColumn from './TwoColumn.astro';
import VideoEmbed from './VideoEmbed.astro';

export const articleComponents = {
  AgentCards,
  Callout,
  CardPlayground,
  CodeBlock,
  CompareCards,
  ContextMeter,
  LessonPractice,
  DesignPlayground,
  Divider,
  Figure,
  Flow,
  Heading,
  ImageGallery: ImageRow,
  ImageRow,
  OrbitDiagram,
  Paragraph,
  Post,
  PromptBuilder,
  PromptCompare,
  Prose,
  Pullquote,
  Quote,
  StatDial,
  Subheading,
  Toc,
  TokenStrip,
  TwoColumn,
  VideoEmbed,
};
