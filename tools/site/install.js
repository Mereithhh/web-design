const installDialog = document.querySelector('#install')
const commandText = document.querySelector('#command')
const copyStatus = document.querySelector('#status')
const showInstall = document.querySelector('#showInstall')

function selectSource() {
  commandText.textContent = 'npx skills add ' + document.querySelector('#source').value + ' -p'
  copyStatus.textContent = ''
}
document.querySelector('#source').addEventListener('change', selectSource)
showInstall.addEventListener('click', () => {
  copyStatus.textContent = ''
  installDialog.showModal()
})
if (location.hash === '#install') installDialog.showModal()
installDialog.addEventListener('close', () => {
  if (location.hash === '#install') history.replaceState(null, '', location.pathname + location.search)
  showInstall.focus({ preventScroll: true })
})
installDialog.addEventListener('click', event => {
  if (event.target !== installDialog) return
  const rect = installDialog.getBoundingClientRect()
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) installDialog.close()
})
document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(commandText.textContent)
    copyStatus.textContent = '已复制到剪贴板'
  } catch {
    const selection = window.getSelection()
    selection.selectAllChildren(commandText)
    copyStatus.textContent = '已选中命令，请手动复制'
  }
})
