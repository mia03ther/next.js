import { styles } from '../styles/access-error-styles'

export function HTTPAccessErrorFallback({
  status,
  message,
}: {
  status: number
  message: string
}) {
  return (
    <>
      {/* <head> */}
      <title>{`${status}: ${message}`}</title>
      {/* </head> */}
      <div className="next-error" style={styles.error}>
        <div>
          <style
            dangerouslySetInnerHTML={{
              /* Minified CSS from
                body { margin: 0; }
                .next-error { color: #000; background: #fff; }
                .next-error-h1 {
                  border-right: 1px solid rgba(0, 0, 0, .3);
                }

                @media (prefers-color-scheme: dark) {
                  .next-error { color: #fff; background: #000; }
                  .next-error-h1 {
                    border-right: 1px solid rgba(255, 255, 255, .3);
                  }
                }

                The color/background are scoped to the fallback container
                instead of `body`: with cacheComponents the fallback segment
                can stay mounted (hidden) after navigating away, and a
                `body` rule would keep painting the destination page.
              */
              __html: `body{margin:0}.next-error{color:#000;background:#fff}.next-error-h1{border-right:1px solid rgba(0,0,0,.3)}@media (prefers-color-scheme:dark){.next-error{color:#fff;background:#000}.next-error-h1{border-right:1px solid rgba(255,255,255,.3)}}`,
            }}
          />
          <h1 className="next-error-h1" style={styles.h1}>
            {status}
          </h1>
          <div style={styles.desc}>
            <h2 style={styles.h2}>{message}</h2>
          </div>
        </div>
      </div>
    </>
  )
}
