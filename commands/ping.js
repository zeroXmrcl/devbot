/*
 * Copyright (c) 2026 zeroXmrcl (aka 0xmrcl)
 *
 * Licensed under the PolyForm Noncommercial License 1.0.0.
 * See the LICENSE file for full terms.
 */

export default {
    data: {
        name: 'ping',
        description: 'Answers with Pong!',
    },
    async execute(interaction) {
        await interaction.reply('Pong!');
    },
};
