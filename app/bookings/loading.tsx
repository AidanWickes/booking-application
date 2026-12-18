export default function Loading() {
  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight">Bookings</h1>
      <p className="sr-only" role="status">
        Loading bookings...
      </p>
      <section
        aria-label="Loading bookings"
        aria-busy="true"
        className="mt-6 overflow-x-auto"
      >
        <table className="w-full text-left">
          <caption className="text-left">Bookings loading</caption>
          <thead>
            <tr>
              <th scope="col">Resource</th>
              <th scope="col">Building</th>
              <th scope="col">When</th>
            </tr>
          </thead>
          <tbody aria-hidden="true">
            {Array.from({ length: 4 }, (_, index) => (
              <tr key={index}>
                <td className="py-3 pr-4">
                  <span className="block h-4 w-36 animate-pulse rounded bg-rule" />
                </td>
                <td className="py-3 pr-4">
                  <span className="block h-4 w-28 animate-pulse rounded bg-rule" />
                </td>
                <td className="py-3">
                  <span className="block h-4 w-48 animate-pulse rounded bg-rule" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
