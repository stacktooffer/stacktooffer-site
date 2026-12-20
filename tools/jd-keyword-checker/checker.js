
const SKILLS = [
 ["C#",["c#","csharp"]],[".NET Core",[".net core","dotnet core"]],[".NET 8",[".net 8","dotnet 8"]],[".NET 6",[".net 6"]],["ASP.NET Core",["asp.net core","aspnet core"]],
 ["ASP.NET",["asp.net","aspnet"]],["Web API",["web api","webapi"]],["REST API",["rest api","restful","rest"]],["Minimal APIs",["minimal api"]],
 ["Entity Framework Core",["entity framework core","ef core","entity framework"]],["LINQ",["linq"]],["SQL Server",["sql server","mssql"]],
 ["SQL",["sql"]],["PostgreSQL",["postgresql","postgres"]],["MySQL",["mysql"]],["Redis",["redis"]],["MongoDB",["mongodb","mongo"]],
 ["Azure",["azure"]],["AWS",["aws","amazon web services"]],["Docker",["docker"]],["Kubernetes",["kubernetes","k8s"]],
 ["CI/CD",["ci/cd","continuous integration","continuous delivery"]],["GitHub Actions",["github actions"]],["Azure DevOps",["azure devops"]],
 ["React",["react"]],["TypeScript",["typescript"]],["JavaScript",["javascript"]],["Angular",["angular"]],["Vue",["vue"]],["Blazor",["blazor"]],
 ["HTML/CSS",["html","css"]],["xUnit",["xunit"]],["NUnit",["nunit"]],["Unit Testing",["unit test","unit tests","unit testing"]],
 ["Integration Testing",["integration test","integration tests","integration testing"]],["JWT",["jwt","json web token"]],["OAuth",["oauth"]],["Authentication",["authentication","authorization"]],
 ["Microservices",["microservice","microservices"]],["SignalR",["signalr"]],["gRPC",["grpc"]],["GraphQL",["graphql"]],
 ["RabbitMQ",["rabbitmq"]],["Kafka",["kafka"]],["Azure Service Bus",["service bus"]],["Hangfire",["hangfire"]],
 ["Dependency Injection",["dependency injection"]],["Async/Await",["async","await"]],["Multithreading",["multithread","threading"]],
 ["Design Patterns",["design pattern"]],["SOLID",["solid"]],["Clean Architecture",["clean architecture"]],["CQRS",["cqrs"]],
 ["MediatR",["mediatr"]],["Dapper",["dapper"]],["ADO.NET",["ado.net"]],["WPF",["wpf"]],["WinForms",["winforms"]],
 ["MVC",["mvc"]],["Razor Pages",["razor"]],["Blazor Server",["blazor server"]],["MAUI",["maui","xamarin"]],
 ["Performance Optimization",["performance optim","performance tuning","optimization"]],["Caching",["caching","cache"]],
 ["Logging",["logging","serilog"]],["Application Insights",["application insights"]],["Terraform",["terraform"]],
 ["Git",["git"]],["Agile/Scrum",["agile","scrum"]],["System Design",["system design"]],["Distributed Systems",["distributed system"]],
 ["Event-Driven Architecture",["event-driven","event driven"]],["Message Queues",["message queue"]],["WebSockets",["websocket"]],
 ["Selenium",["selenium"]],["Playwright",["playwright"]],["Azure Functions",["azure functions"]],["Cosmos DB",["cosmos db","cosmosdb"]],
 ["Elasticsearch",["elasticsearch","elastic search"]],["Power BI",["power bi"]],["SSIS/SSRS",["ssis","ssrs"]],["Web Forms",["web forms","webforms"]],["WCF",["wcf"]]
];
const STOP = new Set("net asp core the a an and or of to in for with on at by from as is are be will you your we our this that it its who what work working team years year experience strong good excellent required requirements responsibilities include including using use used ability skills skill knowledge understanding familiar plus etc job role candidate ideal must have has can should would about into across within per day days".split(" "));
function norm(t){return " "+(t||"").toLowerCase().replace(/[^a-z0-9+#./ ]/g," ")+" ";}
function hasSkill(text, aliases){ const n=norm(text); return aliases.some(a=>{ const pat=a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"); return new RegExp("(^|[^a-z0-9])"+pat+"([^a-z0-9]|$)","i").test(n); }); }
function topTerms(jd, resume, limit){
  const counts={}; (jd.toLowerCase().match(/[a-z][a-z0-9+#]{2,}/g)||[]).forEach(w=>{ if(!STOP.has(w)) counts[w]=(counts[w]||0)+1; });
  const r=norm(resume);
  return Object.entries(counts).filter(([w,c])=>c>=2 && !r.includes(" "+w+" ")).sort((a,b)=>b[1]-a[1]).slice(0,limit).map(([w,c])=>({term:w,count:c}));
}
function analyze(jd, resume){
  let jdSkills = SKILLS.filter(([name,al])=>hasSkill(jd,al));
  const names = jdSkills.map(([n])=>n);
  if (names.includes("ASP.NET Core") && !/asp\.net(?!\s+core)/i.test(jd)) jdSkills = jdSkills.filter(([n])=>n!=="ASP.NET");
  if (names.includes("SQL Server")) jdSkills = jdSkills.filter(([n])=>n!=="SQL");
  if (names.includes("Entity Framework Core")) jdSkills = jdSkills.filter(([n])=>n!=="ADO.NET");
  const matched = jdSkills.filter(([name,al])=>hasSkill(resume,al)).map(([n])=>n);
  const missing = jdSkills.filter(([name,al])=>!hasSkill(resume,al)).map(([n])=>n);
  const score = jdSkills.length? Math.round(100*matched.length/jdSkills.length):0;
  const terms = topTerms(jd, resume, 12);
  const bullets = missing.map(s=>`Proof bullet for ${s}: "Built [system/feature] with ${s}, serving [scale], improving [metric] by [X]%." Only add it if you can defend it out loud.`);
  return {score, total:jdSkills.length, matched, missing, terms, bullets};
}
if (typeof module!=="undefined") module.exports={analyze,SKILLS};
