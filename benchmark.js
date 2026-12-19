// Each pair lists minified JSON and SlimAgent. Values are billed tokens, exact matches and trials.
const results = [
  {
    model: "gemini-3.5-flash-lite",
    path: "benchmarks/results/2026-12-19_gemini_gemini-3.5-flash-lite.md",
    stats: [
      ["all",[25690,12,15],[15606,12,15]],
      ["log_triage",[10089,0,3],[5806,0,3]],
      ["orders_nested",[4138,3,3],[2859,3,3]],
      ["products_no_uuid",[1698,3,3],[1438,3,3]],
      ["service_graph",[1957,3,3],[1800,3,3]],
      ["users_filter",[7808,3,3],[3703,3,3]]
    ]
  },
  {
    model: "gemini-3.8-flash",
    path: "benchmarks/results/2026-12-19_gemini_gemini-3.8-flash.md",
    stats: [
      ["all",[29236,15,15],[17540,15,15]],
      ["log_triage",[11560,3,3],[6530,3,3]],
      ["orders_nested",[4406,3,3],[3096,3,3]],
      ["products_no_uuid",[1997,3,3],[1742,3,3]],
      ["service_graph",[2848,3,3],[2237,3,3]],
      ["users_filter",[8425,3,3],[3935,3,3]]
    ]
  },
  {
    model: "gpt-6-luna",
    path: "benchmarks/results/2026-12-19_openai_gpt-6-luna.md",
    stats: [
      ["all",[20777,14,15],[12383,15,15]],
      ["log_triage",[8013,2,3],[4464,3,3]],
      ["orders_nested",[3431,3,3],[2458,3,3]],
      ["products_no_uuid",[1454,3,3],[1196,3,3]],
      ["service_graph",[1728,3,3],[1379,3,3]],
      ["users_filter",[6151,3,3],[2886,3,3]]
    ]
  },
  {
    model: "gpt-6.1-terra",
    path: "benchmarks/results/2026-12-19_openai_gpt-6.1-terra.md",
    stats: [
      ["all",[20368,15,15],[12065,15,15]],
      ["log_triage",[7793,3,3],[4340,3,3]],
      ["orders_nested",[3365,3,3],[2404,3,3]],
      ["products_no_uuid",[1431,3,3],[1161,3,3]],
      ["service_graph",[1628,3,3],[1299,3,3]],
      ["users_filter",[6151,3,3],[2861,3,3]]
    ]
  }
];

const model = document.querySelector('#model');
const task = document.querySelector('#task');
const bars = document.querySelectorAll('#result .bar');

function updateChart() {
  const run = results[model.value];
  const [, json, slim] = run.stats[task.value];
  const savings = 100 * (1 - slim[0] / json[0]);
  document.querySelector('#delta').textContent = savings.toFixed(1) + '%';
  bars.forEach((bar, i) => {
    const [tokens, exact, count] = i ? slim : json;
    bar.querySelector('b').textContent = tokens.toLocaleString('en-US');
    bar.querySelector('i').style.width = 100 * tokens / json[0] + '%';
    bar.querySelector('span').textContent = exact + ' of ' + count + ' exact matches';
  });
  let note = 'Both formats returned every expected record with no extras.';
  if (slim[1] !== json[1]) {
    note = 'Minified JSON missed one exact match in log triage. SlimAgent matched every run.';
  } else if (slim[1] < slim[2]) {
    note = 'Both formats missed matches on the log task in all three runs.';
  }
  document.querySelector('#note').textContent = note;
  document.querySelector('#source').href = 'https://github.com/smailsw/slimagent/blob/main/' + run.path;
}

model.addEventListener('change', updateChart);
task.addEventListener('change', updateChart);
updateChart();
