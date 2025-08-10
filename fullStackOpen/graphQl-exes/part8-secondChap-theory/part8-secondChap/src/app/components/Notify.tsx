interface NotifyParams {
  errorMessage: string | null
}

export default function Notify({ errorMessage }: NotifyParams) {
  if (!errorMessage) {
    return null
  }
  return <div style={{ color: 'red' }}>{errorMessage}</div>
}
