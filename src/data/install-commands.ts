export const installCommand = `git clone https://github.com/killmyselfrin/Velora.git
cd Velora
bash install.sh`;

export const updateCommand = `git pull --ff-only
./install-valora.sh --no-deps --no-login-theme
valora restart`;
