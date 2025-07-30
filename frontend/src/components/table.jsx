import { useTheme } from "../Contexts/themes";

const Table = ({ headers, data, renderActions, className = '' }) => {
  const { darkMode } = useTheme();

  return (
    <div className={`w-full overflow-x-auto ${className}`}>
      <table className={`w-full divide-y table-auto ${darkMode ? "divide-gray-700" : "divide-gray-200"}`}>
        <thead className={darkMode ? "bg-black" : "bg-gray-50"}>
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                {header}
              </th>
            ))}
            {renderActions && (
              <th
                className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${darkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className={darkMode ? "bg-black divide-gray-800" : "bg-white divide-gray-200"}>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={headers.length + (renderActions ? 1 : 0)}
                className={`p-8 text-center ${darkMode ? "text-gray-500" : "text-gray-500"}`}
              >
                No data found
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr key={index} className={darkMode ? "hover:bg-gray-900" : "hover:bg-gray-50"}>
                {Object.values(item).map((value, i) => (
                  <td
                    key={i}
                    className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? "text-gray-300" : "text-gray-500"}`}
                  >
                    {value}
                  </td>
                ))}
                {renderActions && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {renderActions(item)}
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
