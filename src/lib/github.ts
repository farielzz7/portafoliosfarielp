export async function fetchGithubRepos(username: string) {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
    if (!response.ok) {
      throw new Error('No se pudieron obtener los repositorios');
    }
    const data = await response.json();
    return data.map((repo: any) => ({
      name: repo.name,
      description: repo.description || 'Sin descripción',
      url: repo.html_url,
      language: repo.language
    }));
  } catch (error) {
    console.error(error);
    return null;
  }
}
