<script lang="ts">
	import bio from '$lib/data/bio.json';
	import { site } from '$lib/site';

	const b = bio.basics;
	const bare = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
	const withScheme = (url: string) => (/^https?:\/\//.test(url) ? url : `https://${url}`);
</script>

<svelte:head>
	<title>CV · {site.title}</title>
	<meta name="description" content="Curriculum Vitae of Chongye (Tom) Han." />
	<link rel="canonical" href="{site.url}/resume" />
</svelte:head>

<h1 class="page-title">{b.name}</h1>
<p class="cv-contact">
	<a href={`mailto:${b.email}`}>{b.email}</a>
	<a href={b.website}>{bare(b.website)}</a>
	{#each b.profiles as p (p.network)}
		<a href={withScheme(p.url)}>{p.network}/{p.username}</a>
	{/each}
	<span>{b.location.city}, {b.location.region}</span>
</p>
{#if b.researchInterests}
	<p class="lede"><span class="cv-label">Research interests</span> {b.researchInterests}</p>
{/if}

<section class="cv-section">
	<h2>Education</h2>
	{#each bio.education as ed (ed.institution)}
		<div class="cv-item">
			<span class="when">{ed.date}</span>
			<div>
				<h3>{ed.studyType}, {ed.area}</h3>
				<p class="org">{ed.institution}{#if ed.gpa} · GPA {ed.gpa}{/if}</p>
				{#if ed.thesis}
					<p class="cv-thesis"><em>Honors thesis:</em> {@html ed.thesis}</p>
				{/if}
			</div>
		</div>
	{/each}
</section>

<section class="cv-section">
	<h2>Research Experience</h2>
	{#each bio.work as job (job.company + job.position)}
		<div class="cv-item">
			<span class="when">{job.date}</span>
			<div>
				<h3>{job.position}</h3>
				<p class="org">
					{#if job.url}<a href={withScheme(job.url)}>{job.company}</a>{:else}{job.company}{/if}
					· {job.location}
				</p>
				{#if job.summary}<p class="cv-advisors">{@html job.summary}</p>{/if}
				{#if job.highlights?.length}
					<ul>
						{#each job.highlights as h}<li>{@html h}</li>{/each}
					</ul>
				{/if}
			</div>
		</div>
	{/each}
</section>

<section class="cv-section">
	<h2>Presentations &amp; Posters</h2>
	{#each bio.presentations as p}
		<div class="cv-item cv-item-compact">
			<span class="when">
				{p.date}
				{#if p.venue}<span class="when-sub">{p.venue}</span>{/if}
			</span>
			<p class="cv-citation">{@html p.citation}</p>
		</div>
	{/each}
</section>

<section class="cv-section">
	<h2>Honors, Awards &amp; Fellowships</h2>
	{#each bio.awards as award (award.title)}
		<div class="cv-item cv-item-compact">
			<span class="when">{award.date}</span>
			<p class="cv-award">{award.title}</p>
		</div>
	{/each}
</section>

<section class="cv-section">
	<h2>Technical Skills &amp; Languages</h2>
	<dl class="cv-skills">
		{#each bio.skills as group (group.name)}
			<dt>{group.name}</dt>
			<dd>{group.keywords.join('; ')}</dd>
		{/each}
		<dt>Languages</dt>
		<dd>{bio.languages.map((l) => l.language).join('; ')}</dd>
	</dl>
</section>

<section class="cv-section">
	<h2>Teaching Experience</h2>
	{#each bio.teaching as t (t.institution + t.position)}
		<div class="cv-item">
			<span class="when">{t.date}</span>
			<div>
				<h3>{t.position}</h3>
				<p class="org">{t.institution} · {t.location}</p>
				<ul class="cv-courses">
					{#each t.courses as c (c.course)}
						<li>
							<span>{c.course}, <span class="muted">{c.role}</span></span>
							<span class="mono muted">{c.term}</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	{/each}
</section>

<section class="cv-section">
	<h2>Leadership, Service &amp; Outreach</h2>
	{#each bio.volunteer as v (v.organization)}
		<div class="cv-item">
			<span class="when">{v.date}</span>
			<div>
				<h3>{v.position}</h3>
				<p class="org">{v.organization}{#if v.location} · {v.location}{/if}</p>
				{#if v.highlights?.length}
					<ul>
						{#each v.highlights as h}<li>{@html h}</li>{/each}
					</ul>
				{/if}
			</div>
		</div>
	{/each}
</section>
