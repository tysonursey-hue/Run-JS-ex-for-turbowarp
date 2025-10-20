//Look at it. Amazing!
(function(Scratch) {
  'use strict';

  class JSRunner {
    getInfo() {
      return {
        id: 'jsrunner',
        name: 'JS Runner',
        blocks: [
          {
            opcode: 'runJS',
            blockType: Scratch.BlockType.REPORTER,
            text: 'run JS [CODE]',
            arguments: {
              CODE: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "2 + 2"
              }
            }
          }
        ]
      };
    }

    runJS(args) {
      try {
        return eval(args.CODE);
      } catch (e) {
        return `Error: ${e.message}`;
      }
    }
  }

  Scratch.extensions.register(new JSRunner());
})(Scratch);
