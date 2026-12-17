'use strict'
const ko = document.documentElement.lang === 'ko'
const choose = (en, kr) => ko ? kr : en
const model = document.querySelector('.orbital')
if (model) {
  const switches = model.querySelectorAll('.compare button')
  switches.forEach((button, i) => button.addEventListener('click', () => {
    model.dataset.repaired = String(Boolean(i))
    switches.forEach((b, index) => b.setAttribute('aria-pressed', String(i === index)))
    model.querySelector('[role=status]').textContent = i
      ? choose('One finding resolved in the sample.', '샘플에서 1개 항목이 해결됐습니다.')
      : choose('BossPortrait.png found in sample build.', '샘플 빌드에서 BossPortrait.png가 검출됐습니다.')
  }))
}
const dialog = document.querySelector('dialog')
if (dialog) {
  const video = dialog.querySelector('video')
  document.querySelector('.watch').addEventListener('click', () => {
    dialog.showModal()
    video.play().catch(() => {})
  })
  dialog.addEventListener('close', () => video.pause())
  dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close())
  dialog.querySelector('a').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', e => {
    const rect = dialog.getBoundingClientRect()
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close()
  })
}
const steps = document.querySelectorAll('.step')
steps.forEach((step, index) => {
  step.querySelector('summary').addEventListener('click', e => {
    e.preventDefault()
    steps.forEach((item, n) => item.open = index === n)
    document.querySelectorAll('.shots a').forEach((a, n) => a.hidden = index !== n)
  })
})
const email = document.querySelector('.address')
if (email) {
  const address = email.textContent.trim()
  const prefs = new URLSearchParams(location.search)
  if (prefs.get('tool') === 'demoforge') {
    document.querySelector('.email').href = email.href = 'mailto:' + address + '?subject=' + encodeURIComponent(choose('DemoForge support','DemoForge 문의'))
  }
  const status = document.querySelector('.copy span')
  const normal = status.textContent
  let timer
  document.querySelector('.copy').addEventListener('click', async () => {
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(address)
      status.textContent = choose('Copied', '복사 완료')
    } catch {
      const s=window.getSelection()
      s.selectAllChildren(email)
      status.textContent = choose('Copy selected text','선택한 주소 복사')
    }
    timer = setTimeout(() => status.textContent = normal, 2600)
  })
}
const language = document.querySelector('.language')
language.href += location.search + location.hash
