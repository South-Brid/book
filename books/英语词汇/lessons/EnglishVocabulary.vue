<script setup>
import { onBeforeUnmount, ref } from 'vue'
const props = defineProps({
  groups: { type: Array, required: true },
  source: { type: String, required: true },
  program: { type: Object, required: true },
})
const openWord = ref(null)
const failedWord = ref('')
const readingSentence = ref('')
const synth = window.speechSynthesis
// Some browsers populate the voice list asynchronously on the first request.
synth?.getVoices()
const pairedReadings = ['conduct', 'compliment', 'recreation']
let currentAudio
let currentSpeech

function stopReading() {
  if (currentSpeech) {
    currentSpeech = undefined
    synth.cancel()
  }
  currentAudio?.pause()
  currentAudio = undefined
  readingSentence.value = ''
}

function playRecording(entry, sentence) {
  const slug = entry.sentence.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const url = sentence
    ? new URL(`../例句音频/${slug}.mp3`, import.meta.url)
    : new URL(`../音频/${entry.word}.mp3`, import.meta.url)
  const audio = new Audio(url.href)
  currentAudio = audio
  audio.onended = () => { if (currentAudio === audio) stopReading() }
  audio.onerror = () => {
    if (currentAudio !== audio) return
    failedWord.value = entry.word
    stopReading()
  }
  audio.play().catch(audio.onerror)
}

function pronounce(entry, sentence = false) {
  const sameSentence = sentence && readingSentence.value === entry.word
  stopReading()
  failedWord.value = ''
  if (sameSentence) return
  if (sentence) readingSentence.value = entry.word

  const voices = synth?.getVoices().filter(v => /^en(?:[-_]|$)/i.test(v.lang)) ?? []
  const local = voices.filter(v => v.localService)
  const american = v => /^en[-_]US$/i.test(v.lang)
  const voice = local.find(american) ?? local[0] ?? voices.find(american) ?? voices[0]
  if (!voice || !window.SpeechSynthesisUtterance || (!sentence && pairedReadings.includes(entry.word))) {
    playRecording(entry, sentence)
    return
  }

  const speech = new SpeechSynthesisUtterance(sentence ? entry.sentence : entry.word)
  currentSpeech = speech
  speech.voice = voice
  speech.lang = voice.lang
  speech.rate = 0.95
  speech.onend = () => {
    if (currentSpeech !== speech) return
    currentSpeech = undefined
    readingSentence.value = ''
  }
  speech.onerror = () => {
    if (currentSpeech !== speech) return
    currentSpeech = undefined
    playRecording(entry, sentence)
  }
  try { synth.speak(speech) } catch { speech.onerror() }
}

onBeforeUnmount(stopReading)
const replay = seconds => props.source + '?t=' + seconds
const clock = seconds => [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':')

</script>

<template>
  <article class="lesson-body vocabulary">
    <section v-for="(group, order) in groups" :id="group.id" :key="group.id"
      :data-tag="String(order + 1).padStart(2, '0')" :data-title="group.title">
      <header class="family">
        <small>词族 {{ String(order + 1).padStart(2, '0') }} · {{ group.words.length }} 词</small>
        <h2>{{ group.title }}</h2>
        <p>{{ group.intro }}</p>
        <p class="range" lang="en">
          <a v-for="entry in group.words" :key="entry.word" :href="'#word-' + entry.word">{{ entry.word }}</a>
        </p>
      </header>
      <div v-for="entry in group.words" :id="'word-' + entry.word" :key="entry.word" :data-kid="entry.word"
        class="entry" :class="{ open: openWord === entry.word }">
        <div class="band">
          <strong lang="en">{{ entry.word }}</strong>
          <span class="ipa">{{ entry.ipa }}</span>
          <button type="button" class="round" :aria-label="'朗读 ' + entry.word"
            :title="entry.word === 'conduct' ? '朗读 conduct（先名词，后动词）' : '朗读 ' + entry.word"
            @click="pronounce(entry)">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M2.5 6.8h2.8L9 3.6v10.8L5.3 11.2H2.5z"/><path d="M12 6.3a3.6 3.6 0 010 5.4M14 4.2a6.6 6.6 0 010 9.6"/></svg>
          </button>
          <small v-if="entry.review" class="tag">第一课回顾</small>
          <a class="tc" :href="replay(entry.seconds)" :aria-label="entry.word + ' 原课回看 ' + clock(entry.seconds)">{{ clock(entry.seconds) }}</a>
        </div>
        <div class="sample">
          <p lang="en">{{ entry.sentence }}</p>
          <button type="button" class="round"
            :aria-label="(readingSentence === entry.word ? '停止例句 ' : '朗读例句 ') + entry.word"
            @click="pronounce(entry, true)">
            <svg v-if="readingSentence === entry.word" aria-hidden="true" width="12" height="12" viewBox="0 0 12 12"><rect width="12" height="12" rx="2" fill="currentColor"/></svg>
            <svg v-else aria-hidden="true" width="12" height="14" viewBox="0 0 9 10"><path d="M0 0l9 5-9 5z" fill="currentColor"/></svg>
          </button>
          <button type="button" class="reveal" :aria-expanded="openWord === entry.word"
            :aria-label="entry.word + (openWord === entry.word ? ' 收起释义' : ' 查看释义')"
            :aria-controls="'notes-' + entry.word" @click="openWord = openWord === entry.word ? null : entry.word">
            {{ openWord === entry.word ? '收起' : '看释义' }}
          </button>
        </div>
        <p v-if="failedWord === entry.word" role="status" class="failed">音频播放失败，请重试。</p>
        <div :id="'notes-' + entry.word" :hidden="openWord !== entry.word" class="notes">
          <p>{{ entry.translation }}</p>
          <dl>
            <dt>词义</dt><dd class="gloss">{{ entry.meaning }}</dd>
            <dt>记忆</dt><dd>{{ entry.memory }}</dd>
            <dt>搭配</dt><dd>{{ entry.usage }}</dd>
            <dt>词形</dt><dd>{{ entry.related }}</dd>
          </dl>
        </div>
      </div>
      <LessonExample :label="group.label">
        <p>{{ group.question }}</p>
        <a v-if="group.exampleSeconds" class="tc" :href="replay(group.exampleSeconds)">原课例句 {{ clock(group.exampleSeconds) }}</a>
        <template #solution><p>{{ group.answer }}</p></template>
      </LessonExample>
    </section>
    <section id="programming" :data-tag="String(groups.length + 1).padStart(2, '0')" data-title="程序应用">
      <h2>程序应用</h2>
      <LessonExample :label="program.label">
        <p>{{ program.question }}</p>
        <template #solution>
          <p>{{ program.answer }}</p>
          <pre><code>{{ program.code }}</code></pre>
        </template>
      </LessonExample>
    </section>
  </article>
</template>

<style scoped>
.family { margin-bottom: 18px; padding: 26px 28px; border-radius: 16px; background: var(--deep); color: #fff; }
.family small { font: 12px var(--mono); letter-spacing: .14em; opacity: .75; }
.family h2 { margin: 6px 0 0; font: 900 30px/1.3 var(--serif); }
.family p { max-width: 600px; margin: 10px 0 0; font-size: 15px; opacity: .9; }
.range { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px !important; opacity: 1 !important; }
.range a { padding: 1px 12px; border: 1px solid #ffffff59; border-radius: 8px; color: #fff; font: 16px/1.8 var(--latin); text-decoration: none; }
.range a:hover { background: #fff; color: var(--deep); }
.entry { margin: 12px 0; padding: 18px 22px; border: 1px solid var(--line); border-radius: 14px; background: var(--surface); scroll-margin-top: 4rem; }
.entry.open { border-color: var(--accent); }
.band, .sample { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; }
.band strong { font: 600 28px/1.2 var(--latin); }
.ipa { color: var(--muted); font: 14px "Segoe UI", "Lucida Sans Unicode", sans-serif; }
.tag { padding: 0 .6rem; border-radius: 999px; background: var(--tint); color: var(--ink); font-size: .75rem; }
.band .tc { margin-left: auto; }
.sample { margin-top: 8px; }
.sample p { flex: 1 1 320px; margin: 0; font: 19px/1.5 var(--latin); }
.round { display: grid; place-items: center; flex: none; width: 44px; height: 44px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: var(--surface); color: var(--accent); cursor: pointer; }
.round:hover, .reveal:hover { background: var(--tint); }
.reveal { min-height: 44px; padding: 0 18px; border: 1px solid var(--accent); border-radius: 10px; background: var(--surface); color: var(--accent); font: 500 14px "Microsoft YaHei", sans-serif; white-space: nowrap; cursor: pointer; }
.failed { margin: .5rem 0 0; color: #b42318; font-size: .85rem; }
.notes { margin-top: 16px; padding: 18px 20px; border: 1px solid #ebd7ae; border-radius: 12px; background: #fff8ea; }
.notes p { margin: 0; }
.notes dl { display: grid; grid-template-columns: 3.2em minmax(0, 1fr); gap: 10px 14px; margin: 14px 0 0; padding-top: 14px; border-top: 1px solid #ebd7ae; font-size: 15px; line-height: 1.65; }
.notes dt { color: #8a5a00; font-size: 13px; font-weight: 700; line-height: 1.9; }
.notes dd { margin: 0; overflow-wrap: anywhere; }
.notes .gloss { font-weight: 700; }
</style>
