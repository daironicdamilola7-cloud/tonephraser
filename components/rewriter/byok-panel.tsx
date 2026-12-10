'use client'

import { useId, useState, type FormEvent } from 'react'
import { clearStoredKey, isWellFormedKey, KEY_PREFIX, maskKey, testStoredKey, writeStoredKey } from '@/lib/byok'
import { isModelId, MODELS, type ModelId } from '@/lib/tones'
import { useStoredKey } from '@/lib/use-stored-key'

const fieldClass =
  'w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
const secondaryButtonClass =
  'rounded-md border border-border px-4 py-2 text-sm font-medium hover:border-foreground disabled:cursor-not-allowed disabled:opacity-60'

type TestState =
  | { status: 'idle' }
  | { status: 'testing' }
  | { status: 'passed' }
  | { status: 'failed'; message: string }

type ByokPanelProps = {
  model: ModelId
  onModelChange: (model: ModelId) => void
}

export function ByokPanel({ model, onModelChange }: ByokPanelProps) {
  const storedKey = useStoredKey()
  const [draftKey, setDraftKey] = useState('')
  const [saveError, setSaveError] = useState<string | null>(null)
  const [testState, setTestState] = useState<TestState>({ status: 'idle' })
  const keyInputId = useId()
  const modelSelectId = useId()
  const keyErrorId = useId()

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!isWellFormedKey(draftKey)) {
      setSaveError(`Anthropic API keys start with ${KEY_PREFIX}.`)
      return
    }

    try {
      writeStoredKey(draftKey)
      setDraftKey('')
      setSaveError(null)
      setTestState({ status: 'idle' })
    } catch {
      setSaveError('This browser would not save the key. Check that site storage is enabled.')
    }
  }

  async function handleTest() {
    if (!storedKey) return
    setTestState({ status: 'testing' })
    try {
      await testStoredKey(storedKey, model)
      setTestState({ status: 'passed' })
    } catch (error) {
      setTestState({
        status: 'failed',
        message: error instanceof Error ? error.message : 'The key test failed. Try again.',
      })
    }
  }

  function handleRemove() {
    clearStoredKey()
    setTestState({ status: 'idle' })
  }

  const modelLabel = MODELS.find((option) => option.value === model)?.label ?? model

  return (
    <section aria-labelledby="byok-heading" className="flex flex-col gap-5 rounded-lg border border-border bg-card p-5 md:p-6">
      <h2 id="byok-heading" className="font-serif text-2xl">
        Your Anthropic key
      </h2>

      {storedKey ? (
        <div className="flex flex-col gap-4">
          <p className="text-sm">
            Key saved: <code className="font-mono text-sm">{maskKey(storedKey)}</code>
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleTest}
              disabled={testState.status === 'testing'}
              className={secondaryButtonClass}
            >
              {testState.status === 'testing' ? 'Testing…' : 'Test key'}
            </button>
            <button type="button" onClick={handleRemove} className={secondaryButtonClass}>
              Remove key
            </button>
          </div>
          {testState.status === 'passed' && (
            <p role="status" className="text-sm text-primary">
              Key works with {modelLabel}.
            </p>
          )}
          {testState.status === 'failed' && (
            <p role="alert" className="text-sm text-destructive">
              {testState.message}
            </p>
          )}
        </div>
      ) : (
        <form onSubmit={handleSave} className="flex flex-col gap-3">
          <label htmlFor={keyInputId} className="text-sm font-medium">
            Paste your API key
          </label>
          <input
            id={keyInputId}
            type="password"
            value={draftKey}
            onChange={(event) => {
              setDraftKey(event.target.value)
              setSaveError(null)
            }}
            autoComplete="off"
            spellCheck={false}
            placeholder={`${KEY_PREFIX}…`}
            aria-invalid={saveError ? true : undefined}
            aria-describedby={saveError ? keyErrorId : undefined}
            className={fieldClass}
          />
          {saveError && (
            <p id={keyErrorId} role="alert" className="text-sm text-destructive">
              {saveError}
            </p>
          )}
          <div>
            <button
              type="submit"
              className="rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Save key
            </button>
          </div>
        </form>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor={modelSelectId} className="text-sm font-medium">
          Model
        </label>
        <select
          id={modelSelectId}
          value={model}
          onChange={(event) => {
            if (isModelId(event.target.value)) onModelChange(event.target.value)
          }}
          className={fieldClass}
        >
          {MODELS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        Your key is stored only in this browser and is never sent to our servers. Usage is billed to your own Anthropic
        account.
      </p>
    </section>
  )
}
