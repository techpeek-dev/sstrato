import { Command } from 'commander';

const program = new Command();

program
  .name('sstrato')
  .description('Framework de documentación estratificada para desarrollo autónomo con IA')
  .version('0.0.1');

// Los comandos se registran aquí conforme se implementan
// program.addCommand(initCommand);
// program.addCommand(updateCommand);
// program.addCommand(handoffCommand);
// program.addCommand(verifyCommand);

program.parse();
