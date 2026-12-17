<script setup lang="ts">
import type { ProjectContent } from '~/data/site'
import { publishedText, publishedSections } from '~/utils/publishedContent'

const props = defineProps<{ project: ProjectContent }>()
const sections = computed(() => props.project.sections
  .filter(section => publishedSections([section]).length || section.items?.length || section.steps?.length)
  .map(section => ({ ...section, title: publishedText(section.title), body: publishedText(section.body) })))
const role = computed(() => publishedText(props.project.role))

const project = props.project
usePageSeo(project.title, project.summary, { image: project.image })
</script>

<template>
  <article class="container detail-page">
    <NuxtLink
      to="/projects"
      class="text-link"
    ><Icon
      name="lucide:arrow-left"
      class="link-icon"
      aria-hidden="true"
    /> Kembali ke Projects</NuxtLink>
    <header class="detail-heading">
      <p class="section-label">
        {{ project.attribution || 'Detail proyek' }}
      </p>
      <h1>{{ project.title }}</h1>
      <p v-if="publishedText(project.summary)">
        {{ publishedText(project.summary) }}
      </p>
    </header>
    <img
      v-if="project.image"
      class="detail-cover"
      :src="project.image.src"
      :alt="project.image.alt"
      width="1200"
      height="720"
      fetchpriority="high"
    >
    <div class="project-detail-body">
      <aside>
        <template v-if="role">
          <h2>{{ project.roleLabel || 'Peran Goena Labs' }}</h2>
          <p>{{ role }}</p>
          <p v-if="project.roleDescription">
            {{ project.roleDescription }}
          </p>
        </template>
        <a
          v-if="project.url"
          :href="project.url"
          class="text-link"
          target="_blank"
          rel="noopener noreferrer"
        >Buka tautan proyek</a>
        <template v-if="project.source">
          <h2 class="project-source-heading">
            Sumber informasi
          </h2>
          <a
            :href="project.source.url"
            class="text-link"
            target="_blank"
            rel="noopener noreferrer"
          >{{ project.source.label }}</a>
        </template>
      </aside>
      <div
        v-if="sections.length"
        class="reading-body"
      >
        <section
          v-for="section in sections"
          :key="section.title"
        >
          <h2>{{ section.title }}</h2>
          <h3 v-if="section.subheading">
            {{ section.subheading }}
          </h3>
          <p v-if="section.body">
            {{ section.body }}
          </p>
          <p v-if="section.listIntro">
            {{ section.listIntro }}
          </p>
          <ul v-if="section.items?.length">
            <li
              v-for="item in section.items"
              :key="item"
            >
              {{ item }}
            </li>
          </ul>
          <ol v-if="section.steps?.length">
            <li
              v-for="step in section.steps"
              :key="step.title"
            >
              <strong>{{ step.title }}</strong>
              <ul>
                <li
                  v-for="item in step.items"
                  :key="item"
                >
                  {{ item }}
                </li>
              </ul>
            </li>
          </ol>
          <p v-if="section.closing">
            {{ section.closing }}
          </p>
          <blockquote v-if="section.quote">
            <p><strong>{{ section.quote }}</strong></p>
          </blockquote>
        </section>
      </div>
    </div>
  </article>
</template>
