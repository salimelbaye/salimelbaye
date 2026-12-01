import { Hero } from '@/components/sections/hero';
import { Identity } from '@/components/sections/identity';
import { Apps } from '@/components/sections/apps';
import { Studio } from '@/components/sections/studio';
import { Focus } from '@/components/sections/focus';
import { Journey } from '@/components/sections/journey';
import { GitHubActivity } from '@/components/sections/github';
import { Credentials } from '@/components/sections/credentials';
import { Contact } from '@/components/sections/contact';
import { appsSchema } from '@/lib/schema';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Identity />
      <Apps />
      <Studio />
      <Focus />
      <Journey />
      <GitHubActivity />
      <Credentials />
      <Contact />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appsSchema) }}
      />
    </>
  );
}
