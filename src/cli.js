import { program } from 'commander';
import chalk from 'chalk';
import figlet from 'figlet';
import { connect, disconnect } from './commands.js';

if (process.platform !== 'darwin') {
  process.exit(1);
}

console.log(
  chalk.blue(
    figlet.textSync('Tunnelblick CLI', { horizontalLayout: 'full' })
  )
);

program
  .version('1.0.0')
  .description('CLI инструмент для управления Tunnelblick VPN');

// connect 
program
  .command('connect <config>')
  .description('Подключиться к указанной конфигурации VPN')
  .action(async (config) => {

    try {
      await connect(config)
      console.log(chalk.green("SUCCESS"))
    } catch (error) {
      console.log(chalk.red(error.message))
    }
  });

// disconnect
program
  .command('disconnect <config>')
  .description('Отключиться от указанной конфигурации VPN')
  .action(async (config) => {
    try {
      await disconnect(config)
      console.log(chalk.yellow("DISCONNECT"))
    } catch (error) {
      console.log(chalk.red(error.message))
    }
  });

export default program;

