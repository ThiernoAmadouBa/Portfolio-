import React, { useEffect, useState } from 'react'
import { Smartphone, X } from 'lucide-react'

const InstallAppButton = () => {
  const [installPrompt, setInstallPrompt] = useState(null)
  const [isInstalled, setIsInstalled] = useState(false)
  const [showInstructions, setShowInstructions] = useState(false)

  useEffect(() => {
    const displayMode = window.matchMedia('(display-mode: standalone)')
    const updateInstalledState = () => {
      setIsInstalled(displayMode.matches || navigator.standalone === true)
    }
    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault()
      setInstallPrompt(event)
    }
    const handleAppInstalled = () => {
      setIsInstalled(true)
      setInstallPrompt(null)
      setShowInstructions(false)
    }

    updateInstalledState()
    displayMode.addEventListener('change', updateInstalledState)
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)

    return () => {
      displayMode.removeEventListener('change', updateInstalledState)
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
    }
  }, [])

  const handleInstall = async () => {
    if (!installPrompt) {
      setShowInstructions(true)
      return
    }

    const prompt = installPrompt
    setInstallPrompt(null)
    await prompt.prompt()

    const { outcome } = await prompt.userChoice
    if (outcome === 'accepted') {
      setIsInstalled(true)
    }
  }

  if (isInstalled) {
    return null
  }

  const isAppleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent)

  return (
    <div className="install-app-wrap">
      <button
        type="button"
        className="btn btn-install"
        onClick={handleInstall}
        aria-expanded={showInstructions}
      >
        <Smartphone size={18} />
        Installer le portfolio
      </button>
      {showInstructions && (
        <div className="install-help" role="status">
          <p>
            {isAppleMobile
              ? 'Dans Safari, touchez Partager, puis « Sur l’écran d’accueil ».'
              : 'Dans le menu du navigateur, choisissez « Installer cette application » ou « Installer le site ».'
            }
          </p>
          <button
            type="button"
            className="install-help-close"
            onClick={() => setShowInstructions(false)}
            aria-label="Fermer les instructions d’installation"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  )
}

export default InstallAppButton
