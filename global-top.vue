<script setup lang="ts">
import type { SlideRoute } from '@slidev/types'
import { onMounted, onUnmounted, watch } from 'vue'
import { slides } from '#slidev/slides'

function isChapter(route: SlideRoute) {
  const slide = route.meta?.slide
  if (!slide?.title || slide.frontmatter?.hideInToc)
    return false
  return (slide.level ?? 1) === 1
}

function applyChapterNumbers() {
  let number = 0
  for (const route of slides.value) {
    if (!isChapter(route))
      continue
    number += 1
    const label = String(number)
    document.querySelectorAll(`.slidev-page-${route.no} h1`).forEach((heading) => {
      if (heading.getAttribute('data-chapter') !== label)
        heading.setAttribute('data-chapter', label)
    })
  }
}

let observer: MutationObserver | undefined

onMounted(() => {
  applyChapterNumbers()
  observer = new MutationObserver(applyChapterNumbers)
  observer.observe(document.body, { childList: true, subtree: true })
})

onUnmounted(() => observer?.disconnect())

watch(slides, applyChapterNumbers)
</script>

<template />
