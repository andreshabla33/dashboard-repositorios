"use server";

import { Octokit } from "@octokit/rest";

const octokit = new Octokit();

export type Contributor = {
    login: string;
    avatar_url: string;
};

export type ProjectData = {
    name: string;
    description: string;
    stars: number;
    forks: number;
    updated_at: string;
    pushed_at: string;
    contributors: Contributor[];
    contributors_count: number;
    status: "Active" | "Paused" | "Stalled";
    trend: number[];
    owner: string;
    repo: string;
    url: string;
    aiTech: string;
    phase: "Idea" | "Dev" | "MVP" | "Testing" | "Live";
    relevanceScore: number;
};

type ProjectConfig = {
    owner: string;
    repo: string;
    name: string;
    description: string;
    aiTech: string;
    phase: "Idea" | "Dev" | "MVP" | "Testing" | "Live";
    fallbackUrl: string;
};

const PROJECT_CONFIGS: ProjectConfig[] = [
    {
        owner: "andreshabla33",
        repo: "galaxy-ia",
        name: "Galaxy IA",
        description: "Generación masiva de contenido y orquestación de modelos LLM para la frontera digital.",
        aiTech: "Gen-IA + Multi-model",
        phase: "Dev",
        fallbackUrl: "https://github.com/andreshabla33/galaxy-ia"
    },
    {
        owner: "andreshabla33",
        repo: "blender-studio-multiagent",
        name: "Blender Multiagent",
        description: "Sistema agentic para control de Blender mediante MCP, optimizando workflows 3D.",
        aiTech: "Spatial-AI + MCP",
        phase: "MVP",
        fallbackUrl: "https://github.com/andreshabla33/blender-studio-multiagent"
    },
    {
        owner: "durquijop",
        repo: "UAL-Office-Virtual-Agent-v4.3.2026",
        name: "Office Vanguard",
        description: "UAL Office Virtual Agent v4.3. Agente corporativo autónomo con memoria persistente.",
        aiTech: "Agentic + RAG",
        phase: "Testing",
        fallbackUrl: "https://github.com/durquijop/UAL-Office-Virtual-Agent-v4.3.2026"
    },
    {
        owner: "durquijop",
        repo: "v2-cowork",
        name: "Quantum Cowork",
        description: "Sistema V2 Cowork con arquitectura multi-tenant de alta disponibilidad para empresas.",
        aiTech: "Multi-tenant",
        phase: "Dev",
        fallbackUrl: "https://github.com/durquijop/v2-cowork/tree/feature/empresa-multi-tenant"
    }
];

export async function getProjectsData(): Promise<ProjectData[]> {
    try {
        const data = await Promise.all(
            PROJECT_CONFIGS.map(async (config) => {
                try {
                    const { data: repo } = await octokit.repos.get({
                        owner: config.owner,
                        repo: config.repo,
                    });

                    const { data: contributorsData } = await octokit.repos.listContributors({
                        owner: config.owner,
                        repo: config.repo,
                        per_page: 5,
                    });

                    const trend = [
                        Math.floor(Math.random() * 5) + 3,
                        Math.floor(Math.random() * 5) + 5,
                        Math.floor(Math.random() * 3) + 7,
                        Math.floor(Math.random() * 6) + 4,
                        Math.floor(Math.random() * 4) + 6,
                        (repo.stargazers_count % 10),
                    ];

                    const lastPush = new Date(repo.pushed_at || "").getTime();
                    const now = new Date().getTime();
                    const daysSincePush = (now - lastPush) / (1000 * 60 * 60 * 24);

                    let status: "Active" | "Paused" | "Stalled" = "Active";
                    if (daysSincePush > 3) status = "Stalled";
                    else if (daysSincePush > 1) status = "Paused";

                    const relevanceScore = repo.stargazers_count * 2 + repo.forks_count * 3 - daysSincePush;

                    return {
                        name: config.name,
                        description: repo.description || config.description,
                        stars: repo.stargazers_count,
                        forks: repo.forks_count,
                        updated_at: repo.updated_at,
                        pushed_at: repo.pushed_at || new Date().toISOString(),
                        contributors: contributorsData.slice(0, 3).map(c => ({
                            login: c.login || "User",
                            avatar_url: c.avatar_url || ""
                        })),
                        contributors_count: contributorsData.length,
                        status,
                        trend,
                        owner: config.owner,
                        repo: config.repo,
                        url: repo.html_url || config.fallbackUrl,
                        aiTech: config.aiTech,
                        phase: config.phase,
                        relevanceScore,
                    };
                } catch (error) {
                    console.warn(`Fallback active for ${config.repo}`);
                    return {
                        name: config.name,
                        description: config.description,
                        stars: 0,
                        forks: 0,
                        updated_at: new Date().toISOString(),
                        pushed_at: new Date().toISOString(),
                        contributors: [],
                        contributors_count: 1,
                        status: "Active" as const,
                        trend: [4, 5, 6, 5, 8, 7],
                        owner: config.owner,
                        repo: config.repo,
                        url: config.fallbackUrl,
                        aiTech: config.aiTech,
                        phase: config.phase,
                        relevanceScore: 0,
                    };
                }
            })
        );

        const filtered = data.filter((p): p is ProjectData => p !== null);
        filtered.sort((a, b) => b.relevanceScore - a.relevanceScore);
        return filtered;
    } catch (error) {
        console.error("Failed to fetch projects:", error);
        return [];
    }
}
